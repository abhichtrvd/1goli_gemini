import { AutocompleteGroup, SearchResult } from '../searchEngine';

export function renderSearchModal(
  query: string,
  isRecordingVoice: boolean,
  voiceTranscript: string,
  autocompleteData: AutocompleteGroup,
  searchResults: SearchResult[]
): string {
  return `
  <div class="modal-overlay active" id="search-modal-overlay">
    <div class="modal-container search-modal-container">
      <button class="btn-modal-close" id="btn-close-search-modal">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <div style="padding:var(--space-xl);">
        <!-- Voice Waveform Recording State -->
        ${isRecordingVoice ? `
          <div class="voice-waveform-box">
            <div style="font-size:0.875rem; font-weight:700; color:#A7F3D0;">
              1goli Voice Commerce &bull; Listening in Hindi / Hinglish / English...
            </div>
            <div class="waveform-visualizer">
              <div class="waveform-bar"></div>
              <div class="waveform-bar"></div>
              <div class="waveform-bar"></div>
              <div class="waveform-bar"></div>
              <div class="waveform-bar"></div>
              <div class="waveform-bar"></div>
              <div class="waveform-bar"></div>
              <div class="waveform-bar"></div>
            </div>
            <div class="live-transcript-text">
              &ldquo;${voiceTranscript || 'बोलो: पेट दर्द की दवा, या आर्निका 200...'} &rdquo;
            </div>
            <button class="btn-search-submit" id="btn-stop-voice" style="background-color:#EF4444; border-radius:var(--radius-pill); font-size:0.8125rem; padding:6px 16px;">
              Done Speaking
            </button>
          </div>
        ` : ''}

        <!-- Interactive Search Input Inside Modal -->
        <div class="search-input-wrapper" style="margin-bottom:16px;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5" style="margin-right:6px;">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input 
            type="text" 
            class="search-input" 
            id="modal-search-input" 
            placeholder="Type symptom (e.g. 'pet dard', 'gala kharab'), potency, or medicine..." 
            value="${query}"
            autofocus
          />
          <button class="btn-search-voice" id="btn-modal-voice" title="Voice Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
              <line x1="12" y1="19" x2="12" y2="23"/>
              <line x1="8" y1="23" x2="16" y2="23"/>
            </svg>
          </button>
        </div>

        <!-- Curated Symptom Quick Chips -->
        <div style="margin-bottom:16px;">
          <div style="font-size:0.75rem; font-weight:700; color:var(--color-text-muted); margin-bottom:6px;">
            QUICK SYMPTOM SEARCH (HINDI / HINGLISH NLU):
          </div>
          <div class="symptom-quick-chips">
            <span class="symptom-chip" data-search-term="pet dard">पेट दर्द व गैस (Acidity)</span>
            <span class="symptom-chip" data-search-term="chot dard">चोट, मोच व सूजन (Arnica)</span>
            <span class="symptom-chip" data-search-term="gala kharab">गला खराब व टॉन्सिल्स (R1)</span>
            <span class="symptom-chip" data-search-term="chehre ke daag">कील मुंहासे व निखार (Berberis)</span>
            <span class="symptom-chip" data-search-term="kamzori">थकान व कमजोरी (Five Phos)</span>
            <span class="symptom-chip" data-search-term="jod dard">जोड़ों का दर्द व अकड़न (Rhus Tox)</span>
            <span class="symptom-chip" data-search-term="jalan">जलन व छाले (Cantharis)</span>
          </div>
        </div>

        <!-- Categorized Autocomplete Results or Search Results List -->
        ${query ? `
          <div>
            <div style="font-size:0.8125rem; font-weight:800; color:var(--color-primary-900); margin-bottom:8px; display:flex; justify-content:space-between;">
              <span>Semantic Search Results (${searchResults.length} Remedies Found)</span>
              <span style="font-size:0.6875rem; color:var(--color-success-emerald);">pgvector Hybrid Scored</span>
            </div>

            <div style="display:flex; flex-direction:column; gap:8px;">
              ${searchResults.map(res => `
                <div class="seller-offer-row" data-action="open-pdp" data-product-id="${res.product.id}" style="cursor:pointer;">
                  <div style="display:flex; gap:10px; align-items:center;">
                    <img src="${res.product.image}" alt="${res.product.name}" style="width:44px; height:44px; object-fit:contain; border-radius:4px; background-color:var(--color-canvas);" />
                    <div>
                      <div style="font-weight:700; color:var(--color-primary-900); font-size:0.875rem;">
                        ${res.product.name}
                      </div>
                      <div style="font-size:0.6875rem; color:var(--color-primary-700);">
                        ${res.matchReason} ${res.highlightedPotency ? `&bull; Potency <strong>${res.highlightedPotency}</strong>` : ''}
                      </div>
                    </div>
                  </div>
                  <div style="text-align:right;">
                    <div style="font-weight:800; color:var(--color-primary-900);">&#8377;${res.product.bestPrice}</div>
                    <div style="font-size:0.6875rem; color:var(--color-text-muted);">${res.product.totalSellers} Sellers</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : `
          <!-- Default Autocomplete Suggestions Grid -->
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
            <div>
              <div style="font-size:0.75rem; font-weight:700; color:var(--color-text-muted); margin-bottom:6px;">
                POPULAR HOMEOPATHIC REMEDIES:
              </div>
              <div style="display:flex; flex-direction:column; gap:6px;">
                ${autocompleteData.medicines.map(m => `
                  <div style="padding:6px 8px; border-radius:var(--radius-sm); background-color:var(--color-surface-alt); font-size:0.8125rem; display:flex; justify-content:space-between; cursor:pointer;" data-action="open-pdp" data-product-id="${m.id}">
                    <span style="font-weight:600; color:var(--color-primary-900);">${m.name}</span>
                    <span style="font-weight:700; color:var(--color-primary-600);">&#8377;${m.price}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <div>
              <div style="font-size:0.75rem; font-weight:700; color:var(--color-text-muted); margin-bottom:6px;">
                CERTIFIED HOMEOPATH DOCTORS:
              </div>
              <div style="display:flex; flex-direction:column; gap:6px;">
                ${autocompleteData.doctors.map(d => `
                  <div style="padding:6px 8px; border-radius:var(--radius-sm); background-color:var(--color-trust-blue-light); font-size:0.8125rem; display:flex; justify-content:space-between; cursor:pointer;" id="btn-search-doctor-consult">
                    <div>
                      <div style="font-weight:700; color:var(--color-trust-blue);">${d.name}</div>
                      <div style="font-size:0.6875rem; color:var(--color-text-secondary);">${d.specialty}</div>
                    </div>
                    <span style="font-weight:700; color:var(--color-trust-blue);">&#8377;${d.fee}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `}
      </div>
    </div>
  </div>
  `;
}
