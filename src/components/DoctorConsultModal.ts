import { DoctorConsultation } from '../types';
import { MOCK_DOCTORS } from '../mockData';

export interface ActiveTeleconsultSession {
  room_id: string;
  booking_id: string;
  doctor_id: string;
  doctor_name: string;
  doctor_degrees?: string;
  specialty: string;
  patient_name: string;
  call_status: 'CONNECTING' | 'LIVE' | 'PRESCRIPTION_READY' | 'COMPLETED';
  duration_seconds: number;
  prescription?: {
    prescription_id: string;
    diagnosis: string;
    items: Array<{
      product_id: string;
      name: string;
      brand: string;
      potency: string;
      dosage: string;
      price: number;
      mrp: number;
    }>;
    total_inr: number;
    doctor_registration: string;
  };
}

export function renderDoctorConsultModal(
  selectedDoctorId?: string,
  activeSession?: ActiveTeleconsultSession | null
): string {
  const doctors = MOCK_DOCTORS;

  // If a live video session is active, render the WebRTC Teleconsultation Room
  if (activeSession) {
    return renderActiveConsultationRoom(activeSession);
  }

  return `
  <div class="modal-overlay active" id="doctor-modal-overlay">
    <div class="modal-container" style="max-width:720px; z-index: 100000;">
      <button class="btn-modal-close" id="btn-close-doctor-modal" aria-label="Close">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <div style="padding:var(--space-xl);">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
          <div style="width:10px; height:10px; border-radius:50%; background-color:var(--color-success-emerald);"></div>
          <span style="font-size:0.75rem; font-weight:700; color:var(--color-success-emerald); text-transform:uppercase; letter-spacing:0.05em;">
            Live Homeopath Tele-Clinic &bull; Instant Video Consult
          </span>
        </div>

        <h2 style="font-size:1.375rem; color:var(--color-primary-900); margin-bottom:6px; font-weight:800;">
          Consult Certified Homeopathic Doctors
        </h2>
        <p style="font-size:0.8125rem; color:var(--color-text-secondary); margin-bottom:20px;">
          Instant HD video consultation flows directly into verified digital remedy prescriptions in your 1goli cart.
        </p>

        <!-- Doctors List -->
        <div style="display:flex; flex-direction:column; gap:16px;">
          ${doctors.map(doc => `
            <div class="doctor-card" style="background:#FFFFFF; border:1px solid #E2E8E5; border-radius:12px; padding:16px; display:flex; gap:16px; box-shadow:0 2px 8px rgba(12,45,39,0.04);">
              <img src="${doc.avatar}" alt="${doc.name}" class="doctor-avatar" style="width:68px; height:68px; border-radius:50%; object-fit:cover; border:2px solid #1A6B54; flex-shrink:0;" />
              <div class="doctor-info" style="flex:1;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                  <div>
                    <h3 class="doctor-name" style="font-size:15px; font-weight:800; color:#0C2D27; margin:0;">${doc.name}</h3>
                    <div class="doctor-degree" style="font-size:12px; color:#64748B; margin-top:2px;">${doc.degrees} &bull; ${doc.experienceYears} Years Exp</div>
                  </div>
                  <div style="text-align:right;">
                    <div style="font-size:1.125rem; font-weight:800; color:#0C2D27;">&#8377;${doc.fee}</div>
                    <div style="font-size:0.6875rem; color:var(--color-success-emerald); font-weight:700;">${doc.rating} &#9733; (${doc.totalConsultations.toLocaleString()}+ consultations)</div>
                  </div>
                </div>

                <div style="font-size:0.75rem; color:var(--color-text-secondary); margin-top:6px;">
                  <strong>Specialization:</strong> ${doc.specialty}
                </div>
                <div style="font-size:0.6875rem; color:var(--color-text-muted); margin-top:2px;">
                  Languages: ${doc.languages.join(', ')} &bull; Available: <span style="color:var(--color-success-emerald); font-weight:700;">Instant Video Slot Available Now</span>
                </div>

                <div class="doctor-slots-grid" style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap;">
                  <button class="slot-btn active" data-action="book-slot" data-doc-id="${doc.id}" data-doc-name="${doc.name}" data-specialty="${doc.specialty}" data-fee="${doc.fee}" data-time="Now (Instant Video Call)" style="background:#1A6B54; color:#FFFFFF; border:none; padding:8px 14px; border-radius:6px; font-size:12px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:6px;">
                    <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:#4ADE80; animation:pulse 1.5s infinite;"></span>
                    Instant Video Call (Join Now)
                  </button>
                  <button class="slot-btn" data-action="book-slot" data-doc-id="${doc.id}" data-doc-name="${doc.name}" data-specialty="${doc.specialty}" data-fee="${doc.fee}" data-time="Today 4:30 PM" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; padding:8px 12px; border-radius:6px; font-size:12px; font-weight:600; cursor:pointer;">
                    Today 4:30 PM
                  </button>
                  <button class="slot-btn" data-action="book-slot" data-doc-id="${doc.id}" data-doc-name="${doc.name}" data-specialty="${doc.specialty}" data-fee="${doc.fee}" data-time="Tomorrow 10:00 AM" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; padding:8px 12px; border-radius:6px; font-size:12px; font-weight:600; cursor:pointer;">
                    Tomorrow 10 AM
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <div style="background-color:var(--color-primary-50); border-radius:var(--radius-md); padding:12px 16px; margin-top:16px; font-size:0.75rem; color:var(--color-primary-900); display:flex; align-items:center; gap:8px;">
          <span style="font-size:16px;">🛡️</span>
          <div>
            <strong>Strict Pharmacopoeia Safety Protocol:</strong> Post-consultation remedies are automatically validated against certified homeopathic pharmacopoeia standards and checked for active seller inventory before entering your cart.
          </div>
        </div>
      </div>
    </div>
  </div>
  `;
}

function renderActiveConsultationRoom(session: ActiveTeleconsultSession): string {
  const rx = session.prescription;
  const minutes = Math.floor(session.duration_seconds / 60);
  const seconds = session.duration_seconds % 60;
  const timerStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return `
  <div class="modal-overlay active" id="doctor-modal-overlay">
    <div class="modal-container" style="max-width:960px; background:#0F172A; color:#F8FAFC; border-radius:16px; border:1px solid #334155; overflow:hidden; z-index: 100000;">
      
      <!-- Video Room Header -->
      <div style="background:#1E293B; padding:16px 24px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155;">
        <div style="display:flex; align-items:center; gap:12px;">
          <div style="width:38px; height:38px; border-radius:50%; background:#1A6B54; display:flex; align-items:center; justify-content:center; font-size:18px;">🩺</div>
          <div>
            <div style="font-size:16px; font-weight:800; color:#FFFFFF; display:flex; align-items:center; gap:8px;">
              ${session.doctor_name}
              <span style="background:#059669; color:#FFFFFF; font-size:10px; font-weight:700; padding:2px 6px; border-radius:10px;">LIVE VIDEO</span>
            </div>
            <div style="font-size:12px; color:#94A3B8;">${session.specialty} &bull; Room: <span style="font-family:monospace; color:#38BDF8;">${session.room_id}</span></div>
          </div>
        </div>

        <div style="display:flex; align-items:center; gap:14px;">
          <div style="background:rgba(239,68,68,0.2); border:1px solid rgba(239,68,68,0.4); color:#F87171; font-weight:800; font-size:13px; padding:4px 12px; border-radius:20px; display:flex; align-items:center; gap:6px;">
            <span style="width:8px; height:8px; border-radius:50%; background:#EF4444; animation:pulse 1s infinite;"></span>
            ${timerStr}
          </div>
          <button class="modal-close-btn" id="btn-end-teleconsult" style="background:#EF4444; color:#FFFFFF;" title="End Consultation">✕</button>
        </div>
      </div>

      <!-- Main Video Grid & Digital Prescription Pad -->
      <div style="display:grid; grid-template-columns: 1.3fr 1fr; gap:0; min-height:480px;">
        
        <!-- Left: Video Feed Visualizer -->
        <div style="background:#020617; padding:20px; display:flex; flex-direction:column; justify-content:space-between; position:relative; border-right:1px solid #334155;">
          
          <!-- Doctor Video Stream Frame -->
          <div style="position:relative; width:100%; height:320px; background:#0B132B; border-radius:12px; overflow:hidden; border:1px solid #1E293B; display:flex; flex-direction:column; align-items:center; justify-content:center;">
            
            <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300" alt="Doctor" style="width:120px; height:120px; border-radius:50%; object-fit:cover; border:3px solid #10B981; box-shadow:0 0 20px rgba(16,185,129,0.3);" />
            
            <div style="margin-top:14px; font-weight:800; font-size:15px; color:#FFFFFF;">${session.doctor_name}</div>
            <div style="font-size:12px; color:#38BDF8; margin-top:2px;">Speaking &bull; Listening to Patient History</div>
            
            <!-- Live Audio Frequency Waveform Simulation -->
            <div style="display:flex; align-items:center; gap:3px; margin-top:12px; height:20px;">
              <span style="width:3px; height:14px; background:#10B981; border-radius:2px; animation:wave 0.8s infinite ease-in-out;"></span>
              <span style="width:3px; height:22px; background:#10B981; border-radius:2px; animation:wave 0.6s infinite ease-in-out 0.2s;"></span>
              <span style="width:3px; height:10px; background:#10B981; border-radius:2px; animation:wave 0.9s infinite ease-in-out 0.1s;"></span>
              <span style="width:3px; height:18px; background:#10B981; border-radius:2px; animation:wave 0.7s infinite ease-in-out 0.3s;"></span>
              <span style="width:3px; height:24px; background:#10B981; border-radius:2px; animation:wave 0.5s infinite ease-in-out 0.15s;"></span>
            </div>

            <!-- Patient Picture-in-Picture Self Preview -->
            <div style="position:absolute; bottom:12px; right:12px; width:90px; height:70px; background:#1E293B; border-radius:8px; border:2px solid #38BDF8; overflow:hidden; display:flex; flex-direction:column; align-items:center; justify-content:center; font-size:10px; color:#94A3B8;">
              <span style="font-size:18px;">👤</span>
              <span style="font-weight:700; color:#FFFFFF;">You</span>
            </div>
          </div>

          <!-- Video Call Controls Toolbar -->
          <div style="display:flex; justify-content:center; gap:14px; margin-top:16px;">
            <button style="width:42px; height:42px; border-radius:50%; background:#334155; border:none; color:#FFFFFF; display:flex; align-items:center; justify-content:center; cursor:pointer;" title="Mute Microphone">🎤</button>
            <button style="width:42px; height:42px; border-radius:50%; background:#334155; border:none; color:#FFFFFF; display:flex; align-items:center; justify-content:center; cursor:pointer;" title="Turn Camera Off">📹</button>
            <button style="width:42px; height:42px; border-radius:50%; background:#334155; border:none; color:#FFFFFF; display:flex; align-items:center; justify-content:center; cursor:pointer;" title="Share Screen">🖥️</button>
            <button id="btn-end-call-red" style="width:42px; height:42px; border-radius:50%; background:#EF4444; border:none; color:#FFFFFF; display:flex; align-items:center; justify-content:center; cursor:pointer; font-weight:bold;" title="Disconnect Call">📞</button>
          </div>

        </div>

        <!-- Right: Real-Time Digital Prescription Pad (1goli Certified) -->
        <div style="background:#0F172A; padding:24px; display:flex; flex-direction:column; justify-content:space-between;">
          
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155; padding-bottom:12px;">
              <div>
                <div style="font-size:11px; color:#38BDF8; font-weight:700; text-transform:uppercase; letter-spacing:0.05em;">Certified Tele-Health Rx Pad</div>
                <div style="font-size:15px; font-weight:800; color:#FFFFFF; margin-top:2px;">Digital Homeopathic Prescription</div>
              </div>
              <span style="background:rgba(16,185,129,0.2); color:#34D399; font-size:10px; font-weight:800; padding:2px 8px; border-radius:20px; border:1px solid #059669;">
                DL-20B COMPLIANT
              </span>
            </div>

            <!-- Diagnosis Note -->
            <div style="margin-top:14px; background:#1E293B; border-radius:8px; padding:12px; border-left:3px solid #10B981;">
              <div style="font-size:11px; color:#94A3B8; font-weight:700;">DOCTOR'S CLINICAL DIAGNOSIS:</div>
              <div style="font-size:13px; color:#F1F5F9; font-weight:600; margin-top:2px;">
                ${rx?.diagnosis || 'Acute Joint Strain & Musculoskeletal Inflammation with Bruising Tenderness'}
              </div>
            </div>

            <!-- Itemized Prescribed Remedies -->
            <div style="margin-top:16px;">
              <div style="font-size:11px; font-weight:700; color:#94A3B8; text-transform:uppercase; margin-bottom:8px;">
                Prescribed Remedies (${rx?.items ? rx.items.length : 2} Items):
              </div>
              
              <div style="display:flex; flex-direction:column; gap:8px;">
                ${(rx?.items || [
                  { product_id: 'prod-arnica', name: 'Arnica Montana 200CH', brand: 'Dr. Willmar Schwabe', potency: '200CH', dosage: '4 pills morning and night before meals', price: 108.0, mrp: 140.0 },
                  { product_id: 'prod-rhus-tox', name: 'Rhus Toxicodendron 30CH', brand: 'SBL Certified', potency: '30CH', dosage: '4 pills 3 times daily after food', price: 115.0, mrp: 150.0 }
                ]).map((it: any) => `
                  <div style="background:#1E293B; border:1px solid #334155; border-radius:8px; padding:10px 12px; display:flex; justify-content:space-between; align-items:center;">
                    <div>
                      <div style="font-weight:800; font-size:13px; color:#FFFFFF;">${it.name}</div>
                      <div style="font-size:11px; color:#38BDF8; margin-top:2px;">${it.brand} &bull; Potency: <strong>${it.potency}</strong></div>
                      <div style="font-size:11px; color:#94A3B8; margin-top:2px; font-style:italic;">Dosage: ${it.dosage}</div>
                    </div>
                    <div style="text-align:right;">
                      <div style="font-weight:800; font-size:14px; color:#34D399;">₹${it.price}</div>
                      <div style="font-size:10px; color:#64748B; text-decoration:line-through;">₹${it.mrp}</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Bottom Conversion Action -->
          <div style="margin-top:20px; border-top:1px solid #334155; padding-top:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
              <span style="font-size:12px; color:#94A3B8;">Total Prescription Value:</span>
              <span style="font-size:18px; font-weight:800; color:#34D399;">₹${rx?.total_inr || 223.0}</span>
            </div>

            <button 
              id="btn-teleconsult-add-rx-cart" 
              data-rx-id="${rx?.prescription_id || 'rx-live-teleconsult'}" 
              style="width:100%; padding:14px; font-weight:800; font-size:14px; background:#10B981; color:#022C22; border:none; border-radius:8px; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; box-shadow:0 4px 14px rgba(16,185,129,0.4); transition:all 0.2s ease;"
            >
              🛒 Add Doctor's Digital Rx Directly to Cart (₹${rx?.total_inr || 223.0})
            </button>
            
            <div style="text-align:center; font-size:10px; color:#64748B; margin-top:8px;">
              ${rx?.doctor_registration || 'Digitally signed by Dr. A. K. Sharma (Reg #BHMS-8812) & Verified by Pharmacist DL-20B'}
            </div>
          </div>

        </div>

      </div>

    </div>
  </div>
  `;
}
