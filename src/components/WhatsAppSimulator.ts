export function renderWhatsAppSimulator(chatMessages: { from: 'user' | 'bot'; text: string; time: string }[]): string {
  return `
  <div class="modal-overlay active" id="wa-modal-overlay">
    <div class="modal-container" style="max-width:540px; background-color:#F0F2F5;">
      <button class="btn-modal-close" id="btn-close-wa-modal">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <!-- WhatsApp Header -->
      <div style="background-color:#075E54; color:#FFFFFF; padding:16px 20px; border-top-left-radius:var(--radius-xl); border-top-right-radius:var(--radius-xl); display:flex; align-items:center; gap:12px;">
        <div style="width:40px; height:40px; border-radius:50%; background-color:#128C7E; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:1.125rem;">
          1g
        </div>
        <div>
          <div style="font-weight:700; font-size:0.9375rem; display:flex; align-items:center; gap:4px;">
            1goli Official WhatsApp Pharmacy
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#25D366"><circle cx="12" cy="12" r="10"/></svg>
          </div>
          <div style="font-size:0.6875rem; color:#A7F3D0;">Verified Business &bull; Instant Voice & Text Ordering</div>
        </div>
      </div>

      <div style="padding:16px;">
        <!-- Chat Window -->
        <div class="wa-chat-window" id="wa-chat-scroll">
          ${chatMessages.map(msg => `
            <div class="wa-msg ${msg.from === 'user' ? 'wa-msg-out' : 'wa-msg-in'}">
              <div>${msg.text}</div>
              <div class="wa-msg-time">${msg.time} ${msg.from === 'user' ? '&#10003;&#10003;' : ''}</div>
            </div>
          `).join('')}
        </div>

        <!-- Quick Interactive WhatsApp Triggers -->
        <div style="margin-top:12px; display:flex; gap:6px; flex-wrap:wrap;">
          <button class="symptom-chip" id="btn-wa-quick-reorder" style="background-color:#E2F7CB; color:#075E54; font-weight:700;">
            1. "Repeat last month Arnica 30"
          </button>
          <button class="symptom-chip" id="btn-wa-quick-symptom" style="background-color:#FFFFFF; color:#075E54;">
            2. "पेट दर्द और गैस की दवा भेजो"
          </button>
          <button class="symptom-chip" id="btn-wa-quick-track" style="background-color:#FFFFFF; color:#075E54;">
            3. "Track my order #1GOLI-98421"
          </button>
        </div>

        <div style="margin-top:14px; display:flex; gap:8px;">
          <input 
            type="text" 
            id="wa-custom-input" 
            placeholder="Type message in Hindi / English / Hinglish..." 
            style="flex:1; padding:10px 14px; border-radius:20px; border:1px solid #CBD5E1; font-size:0.875rem; background:#FFFFFF; outline:none;"
          />
          <button class="btn-search-voice" id="btn-wa-send" style="background-color:#075E54; color:#FFFFFF; width:42px; height:42px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
  `;
}
