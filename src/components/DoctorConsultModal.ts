import { DoctorConsultation } from '../types';
import { MOCK_DOCTORS } from '../mockData';

export function renderDoctorConsultModal(selectedDoctorId?: string): string {
  const doctors = MOCK_DOCTORS;

  return `
  <div class="modal-overlay active" id="doctor-modal-overlay">
    <div class="modal-container" style="max-width:680px;">
      <button class="btn-modal-close" id="btn-close-doctor-modal">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <div style="padding:var(--space-xl);">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
          <div style="width:10px; height:10px; border-radius:50%; background-color:var(--color-success-emerald);"></div>
          <span style="font-size:0.75rem; font-weight:700; color:var(--color-success-emerald); text-transform:uppercase;">
            Live Homeopath Tele-Clinic
          </span>
        </div>

        <h2 style="font-size:1.375rem; color:var(--color-primary-900); margin-bottom:6px;">
          Consult Certified Homeopath Doctors
        </h2>
        <p style="font-size:0.8125rem; color:var(--color-text-secondary); margin-bottom:20px;">
          Digital consultation flows directly into verified remedy prescriptions in your cart. Zero diagnostic AI hallucination.
        </p>

        <!-- Doctors List -->
        <div style="display:flex; flex-direction:column; gap:16px;">
          ${doctors.map(doc => `
            <div class="doctor-card">
              <img src="${doc.avatar}" alt="${doc.name}" class="doctor-avatar" />
              <div class="doctor-info">
                <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                  <div>
                    <h3 class="doctor-name">${doc.name}</h3>
                    <div class="doctor-degree">${doc.degrees} &bull; ${doc.experienceYears} Years Exp</div>
                  </div>
                  <div style="text-align:right;">
                    <div style="font-size:1.125rem; font-weight:800; color:var(--color-primary-900);">&#8377;${doc.fee}</div>
                    <div style="font-size:0.6875rem; color:var(--color-success-emerald); font-weight:700;">${doc.rating} &#9733; (${doc.totalConsultations.toLocaleString()}+)</div>
                  </div>
                </div>

                <div style="font-size:0.75rem; color:var(--color-text-secondary); margin-top:6px;">
                  <strong>Specialization:</strong> ${doc.specialty}
                </div>
                <div style="font-size:0.6875rem; color:var(--color-text-muted); margin-top:2px;">
                  Languages: ${doc.languages.join(', ')} &bull; Next slot: <span style="color:var(--color-success-emerald); font-weight:700;">${doc.nextAvailableSlot}</span>
                </div>

                <div class="doctor-slots-grid">
                  <button class="slot-btn active" data-action="book-slot" data-doc-id="${doc.id}" data-time="Now (Instant Audio/Video)">
                    Now (Instant Video)
                  </button>
                  <button class="slot-btn" data-action="book-slot" data-doc-id="${doc.id}" data-time="Today 4:30 PM">
                    Today 4:30 PM
                  </button>
                  <button class="slot-btn" data-action="book-slot" data-doc-id="${doc.id}" data-time="Tomorrow 10:00 AM">
                    Tomorrow 10 AM
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <div style="background-color:var(--color-primary-50); border-radius:var(--radius-md); padding:12px; margin-top:16px; font-size:0.75rem; color:var(--color-primary-900);">
          <strong>Strict Safety Protocol:</strong> Post-consultation remedies are automatically validated against national homeopathic pharmacopoeia standards before entering your cart.
        </div>
      </div>
    </div>
  </div>
  `;
}
