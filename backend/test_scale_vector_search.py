"""
Unified HNSW Benchmark & Planner Diagnostics Script.
Executes both Default Planner Behavior (enable_seqscan = ON) and Pure Index Traversal (enable_seqscan = OFF)
in a single session, with fresh EXPLAIN (ANALYZE, BUFFERS, VERBOSE) query plans and true Ground-Truth Recall@10.
"""

import sys
import os
import time
import statistics
from sqlalchemy import text

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.database import SessionLocal, CatalogProduct
from backend.search_service import DatabaseSemanticSearchEngine, generate_neural_embedding


def run_unified_hnsw_scale_benchmark():
    print("=" * 95)
    print("1GOLI ECOMMERCE — UNIFIED HNSW VECTOR SEARCH BENCHMARK & PLANNER DIAGNOSTICS")
    print("=" * 95)

    db = SessionLocal()

    # 1. Database Context
    total_products = db.query(CatalogProduct).count()
    embedded_products = db.query(CatalogProduct).filter(CatalogProduct.embedding_vec.isnot(None)).count()
    user_info = db.execute(text("SELECT current_user, current_database(), version();")).fetchone()

    print(f"-> PostgreSQL User: '{user_info[0]}'")
    print(f"-> Database: '{user_info[1]}'")
    print(f"-> PostgreSQL Version: {user_info[2].split(',')[0]}")
    print(f"-> Total Catalog Products: {total_products}")
    print(f"-> Products with 384-dim Vector Embeddings: {embedded_products}")

    # 2. Fresh EXPLAIN (ANALYZE, BUFFERS, VERBOSE) at ef_search = 40 (Default)
    sample_query = "pet dard aur gas ki dawa"
    sample_vec = generate_neural_embedding(sample_query)
    sample_vec_str = "[" + ",".join(str(x) for x in sample_vec) + "]"

    print("\n" + "-" * 95)
    print("FRESH EXPLAIN (ANALYZE, BUFFERS, VERBOSE) — FRESH EXECUTION AT ef_search = 40 (DEFAULT SETTINGS)")
    print("-" * 95)

    db.execute(text("SET enable_seqscan = on;"))
    db.execute(text("SET hnsw.ef_search = 40;"))

    explain_sql = text("""
        EXPLAIN (ANALYZE, BUFFERS, VERBOSE, COSTS, TIMING)
        SELECT 
            p.id,
            p.name,
            p.hindi_name,
            p.brand,
            p.category,
            p.best_price,
            p.mrp,
            (1.0 - (p.embedding_vec <=> CAST(:query_vec AS vector))) AS cosine_similarity
        FROM catalog_products p
        WHERE p.embedding_vec IS NOT NULL
        ORDER BY p.embedding_vec <=> CAST(:query_vec AS vector) ASC
        LIMIT 5;
    """)

    fresh_plan = db.execute(explain_sql, {"query_vec": sample_vec_str}).fetchall()
    for row in fresh_plan:
        print(row[0])

    # 3. Compute Exact Brute-Force Ground Truth (Top 10 via Sequential Vector Scan) across 10 Clinical Queries
    test_queries = [
        ("pet dard aur gas ki homeopathic dawa", "Gastrointestinal / Colic"),
        ("chot dard aur moch ke liye drop", "Trauma / Sprains / Arnica"),
        ("chehre ke daag aur keel muhase", "Skin / Acne / Blemishes"),
        ("gale me kharash aur tonsils", "Respiratory / Tonsils / Sore Throat"),
        ("anxiety tension aur neend na aana", "Mind / Insomnia / Restlessness"),
        ("gurde ki pathri aur peshab me jalan", "Renal Colic / Berberis"),
        ("sar dard aur aadha shishi migraine", "Headache / Migraine"),
        ("sukhi khansi aur seene me jalan", "Dry Cough / Chest Congestion"),
        ("bukhara aur jism me thakan weakness", "Fever / Body Ache / Fatigue"),
        ("jodo ka dard aur gathiya arthritis", "Joint Pain / Rheumatism / Rhus Tox")
    ]

    print("\n" + "-" * 95)
    print("COMPUTING EXACT BRUTE-FORCE GROUND TRUTH (10 Queries x Top-10 Exact Scan)")
    print("-" * 95)

    query_data = []
    for q, label in test_queries:
        vec = generate_neural_embedding(q)
        vec_str = "[" + ",".join(str(x) for x in vec) + "]"
        query_data.append({"query": q, "label": label, "vec_str": vec_str})

    exact_ground_truth = {}
    for q_item in query_data:
        db.execute(text("SET LOCAL enable_indexscan = off;"))
        db.execute(text("SET LOCAL enable_bitmapscan = off;"))
        rows = db.execute(
            text("""
                SELECT p.id, p.name, (1.0 - (p.embedding_vec <=> CAST(:query_vec AS vector))) AS cosine_sim
                FROM catalog_products p
                WHERE p.embedding_vec IS NOT NULL
                ORDER BY p.embedding_vec <=> CAST(:query_vec AS vector) ASC
                LIMIT 10;
            """),
            {"query_vec": q_item["vec_str"]}
        ).fetchall()
        db.execute(text("SET LOCAL enable_indexscan = on;"))
        db.execute(text("SET LOCAL enable_bitmapscan = on;"))
        exact_ground_truth[q_item["query"]] = [r[0] for r in rows]
        print(f"  -> '{q_item['query'][:35]:<35}' -> Top 1 Exact Match: {rows[0][1]} (Sim: {rows[0][2]:.4f})")

    # 4. Sweep ef_search under BOTH Planner Configurations in the SAME Session
    ef_values = [10, 20, 40, 64, 100, 150, 200]

    def benchmark_sweep(enable_seqscan_setting: bool):
        mode_label = "DEFAULT PLANNER (enable_seqscan = ON)" if enable_seqscan_setting else "FORCED INDEX (enable_seqscan = OFF)"
        setting_sql = "SET enable_seqscan = on;" if enable_seqscan_setting else "SET enable_seqscan = off;"
        db.execute(text(setting_sql))

        results = []
        for ef in ef_values:
            db.execute(text(f"SET hnsw.ef_search = {ef};"))

            # Warmup runs on the index
            for q_item in query_data[:3]:
                db.execute(
                    text("""
                        SELECT p.id FROM catalog_products p
                        WHERE p.embedding_vec IS NOT NULL
                        ORDER BY p.embedding_vec <=> CAST(:query_vec AS vector) ASC
                        LIMIT 10;
                    """),
                    {"query_vec": q_item["vec_str"]}
                ).fetchall()

            # Check query plan node chosen by PostgreSQL
            plan_check = db.execute(
                text("""
                    EXPLAIN (COSTS, BUFFERS)
                    SELECT p.id FROM catalog_products p
                    WHERE p.embedding_vec IS NOT NULL
                    ORDER BY p.embedding_vec <=> CAST(:query_vec AS vector) ASC
                    LIMIT 10;
                """),
                {"query_vec": query_data[0]["vec_str"]}
            ).fetchall()
            plan_text = " ".join(r[0] for r in plan_check)
            if "Index Scan using idx_catalog_products_embedding_hnsw" in plan_text:
                plan_type = "Index Scan (HNSW)"
            elif "Seq Scan" in plan_text:
                plan_type = "Seq Scan (Brute-Force)"
            else:
                plan_type = "Bitmap/Other"

            all_latencies = []
            recalls = []

            for q_item in query_data:
                q_str = q_item["query"]
                v_str = q_item["vec_str"]
                gt_ids = set(exact_ground_truth[q_str])

                q_times = []
                final_res_ids = []
                for _ in range(10):
                    t0 = time.perf_counter()
                    res_rows = db.execute(
                        text("""
                            SELECT p.id FROM catalog_products p
                            WHERE p.embedding_vec IS NOT NULL
                            ORDER BY p.embedding_vec <=> CAST(:query_vec AS vector) ASC
                            LIMIT 10;
                        """),
                        {"query_vec": v_str}
                    ).fetchall()
                    t_elapsed = (time.perf_counter() - t0) * 1000.0
                    q_times.append(t_elapsed)
                    final_res_ids = [r[0] for r in res_rows]

                all_latencies.extend(q_times)
                matched_count = len(gt_ids.intersection(set(final_res_ids)))
                recall_pct = (matched_count / 10.0) * 100.0
                recalls.append((q_str, matched_count, recall_pct))

            med_lat = statistics.median(all_latencies)
            mean_lat = statistics.mean(all_latencies)
            min_lat = min(all_latencies)
            max_lat = max(all_latencies)
            avg_recall = sum(r[2] for r in recalls) / len(recalls)

            results.append({
                "ef": ef,
                "plan_type": plan_type,
                "median": med_lat,
                "mean": mean_lat,
                "min": min_lat,
                "max": max_lat,
                "recall": avg_recall,
                "matches": f"{sum(r[1] for r in recalls)}/{len(recalls)*10}"
            })

        return results

    print("\n" + "=" * 95)
    print("SIDE-BY-SIDE BENCHMARK: DEFAULT PLANNER (enable_seqscan=ON) vs FORCED INDEX (enable_seqscan=OFF)")
    print("=" * 95)

    default_results = benchmark_sweep(enable_seqscan_setting=True)
    forced_results = benchmark_sweep(enable_seqscan_setting=False)

    print("\n--- [MODE A: DEFAULT PLANNER (enable_seqscan = ON)] ---")
    print(f"{'ef_search':<10} | {'Plan Node Selected':<24} | {'Median (ms)':<12} | {'Min (ms)':<10} | {'Max (ms)':<10} | {'Recall@10':<11} | {'Exact Matches'}")
    print("-" * 95)
    for r in default_results:
        print(f"{r['ef']:<10} | {r['plan_type']:<24} | {r['median']:<12.3f} | {r['min']:<10.3f} | {r['max']:<10.3f} | {r['recall']:>5.1f}%     | {r['matches']}")

    print("\n--- [MODE B: PURE HNSW TRAVERSAL (enable_seqscan = OFF / Large Catalog Simulation)] ---")
    print(f"{'ef_search':<10} | {'Plan Node Selected':<24} | {'Median (ms)':<12} | {'Min (ms)':<10} | {'Max (ms)':<10} | {'Recall@10':<11} | {'Exact Matches'}")
    print("-" * 95)
    for r in forced_results:
        print(f"{r['ef']:<10} | {r['plan_type']:<24} | {r['median']:<12.3f} | {r['min']:<10.3f} | {r['max']:<10.3f} | {r['recall']:>5.1f}%     | {r['matches']}")

    # Reset default settings
    db.execute(text("SET enable_seqscan = on;"))
    db.execute(text("SET hnsw.ef_search = 40;"))
    db.close()

    print("\n" + "=" * 95)
    print("[RESULT] Single unified benchmark session complete.")
    print("=" * 95)


def test_scale_hnsw_vector_search():
    run_unified_hnsw_scale_benchmark()


def test_production_scoped_vector_search_configuration():
    from backend.test_production_vector_search import test_production_scoped_hnsw_configuration
    test_production_scoped_hnsw_configuration()


if __name__ == "__main__":
    run_unified_hnsw_scale_benchmark()
    test_production_scoped_vector_search_configuration()
