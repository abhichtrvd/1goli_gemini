import { HealthProfile } from '../types';

export function renderHealthProfileModal(profile: HealthProfile): string {
  return `
  <div class="modal-overlay active" id="profile-modal-overlay">
    <div class="modal-container" style="max-width:580px;">
      <button class="btn-modal-close" id="btn-close-profile-modal">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <div style="padding:var(--space-xl);">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
          <div style="width:10px; height:10px; border-radius:50%; background-color:var(--color-primary-600);"></div>
          <span style="font-size:0.75rem; font-weight:700; color:var(--color-primary-600); text-transform:uppercase;">
            Opt-in Encrypted Profile
          </span>
        </div>

        <h2 style="font-size:1.375rem; color:var(--color-primary-900); margin-bottom:6px;">
          Personal & Family Health Profile
        </h2>
        <p style="font-size:0.8125rem; color:var(--color-text-secondary); margin-bottom:20px;">
          Powers explainable refill reminders and relevant remedy suggestions without medical black-boxes.
        </p>

        <!-- Profile Details -->
        <div style="background-color:var(--color-surface-alt); border-radius:var(--radius-md); padding:14px; margin-bottom:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <div style="font-weight:700; color:var(--color-primary-900); font-size:0.9375rem;">
              ${profile.name} (${profile.age} Yrs &bull; ${profile.gender})
            </div>
            <span style="font-size:0.75rem; font-weight:700; color:var(--color-success-emerald);">Encrypted</span>
          </div>

          <div style="font-size:0.75rem; color:var(--color-text-secondary); margin-bottom:8px;">
            <strong>Tracked Chronic Care:</strong>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px;">
            ${profile.chronicConditions.map(c => `
              <span class="symptom-chip" style="background-color:#FFFFFF; border:1px solid var(--color-border-medium);">
                ${c}
              </span>
            `).join('')}
          </div>

          <div style="font-size:0.75rem; color:var(--color-text-secondary); margin-bottom:8px;">
            <strong>Active 30-Day Courses:</strong>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${profile.activeRemedies.map(r => `
              <span class="symptom-chip" style="background-color:var(--color-primary-50); color:var(--color-primary-800); border:1px solid var(--color-primary-200);">
                ${r}
              </span>
            `).join('')}
          </div>
        </div>

        <!-- Explainable AI Privacy Settings -->
        <div style="border:1px solid var(--color-border-light); border-radius:var(--radius-md); padding:14px;">
          <div style="font-size:0.875rem; font-weight:700; color:var(--color-primary-900); margin-bottom:4px;">
            Explainable AI Transparency
          </div>
          <p style="font-size:0.75rem; color:var(--color-text-secondary); margin-bottom:10px;">
            Every remedy recommendation must display a visible plain-language rationale.
          </p>

          <label style="display:flex; align-items:center; gap:8px; font-size:0.8125rem; color:var(--color-primary-900); font-weight:600; cursor:pointer;">
            <input type="checkbox" ${profile.allowExplainableAI ? 'checked' : ''} id="toggle-explainable-ai" />
            <span>Enable transparent recommendation reasons on PDP and Search</span>
          </label>
        </div>

        <button class="btn-search-submit" id="btn-save-profile" style="width:100%; margin-top:20px; padding:12px; font-size:0.9375rem;">
          Update Health Profile
        </button>
      </div>
    </div>
  </div>
  `;
}
