import { supabase } from './supabaseClient.js';

// Usaremos a clinic_id do mock inicial (inserida via seed.sql)
const CLINIC_ID = '00000000-0000-0000-0000-000000000001';

const patientsTableBody = document.getElementById('patientsTableBody');
const searchInput = document.getElementById('searchInput');

async function loadPatients(query = '') {
  try {    
    let dbQuery = supabase
      .from('patients')
      .select(`
        id, name, phone, email, cpf, last_appointment_at,
        patient_crm (stage)
      `)
      .eq('clinic_id', CLINIC_ID)
      .order('created_at', { ascending: false });
      
    if (query) {
      dbQuery = dbQuery.or(`name.ilike.%${query}%,phone.ilike.%${query}%,cpf.ilike.%${query}%`);
    }

    const { data, error } = await dbQuery;

    if (error) {
      console.error('Error fetching patients:', error);
      showErrorState(error.message);
      return;
    }

    renderPatients(data);
  } catch (err) {
    console.error('Unexpected error:', err);
    showErrorState(err.message);
  }
}

function renderPatients(patients) {
  if (!patients || patients.length === 0) {
    patientsTableBody.innerHTML = `
      <tr>
        <td colspan="5">
          <div class="empty-state glass-panel">
            <i data-feather="user-x"></i>
            <h3>Nenhum paciente encontrado</h3>
            <p>Cadastre seu primeiro paciente clicando no botão acima.</p>
          </div>
        </td>
      </tr>
    `;
    feather.replace();
    return;
  }

  const html = patients.map(p => {
    // Generate initials for avatar
    const initials = p.name ? p.name.substring(0, 2).toUpperCase() : '??';
    
    // Format last appointment
    const lastAppt = p.last_appointment_at 
      ? new Date(p.last_appointment_at).toLocaleDateString('pt-BR') 
      : 'Sem histórico';
      
    // Determine CRC Stage and badge class
    let stage = 'LEAD';
    let badgeClass = 'badge-lead';
    
    if (p.patient_crm && p.patient_crm.length > 0) {
      const dbStage = p.patient_crm[0].stage;
      const stageMap = {
        'lead': { text: 'Lead', class: 'badge-lead' },
        'active': { text: 'Ativo', class: 'badge-active' },
        'in_treatment': { text: 'Em Tratamento', class: 'badge-treatment' },
        'maintenance': { text: 'Manutenção', class: 'badge-maintenance' },
        'inactive': { text: 'Inativo', class: 'badge-lead' },
        'lost': { text: 'Perdido', class: 'badge-lead' }
      };
      
      stage = stageMap[dbStage]?.text || dbStage.toUpperCase();
      badgeClass = stageMap[dbStage]?.class || 'badge-lead';
    }

    return `
      <tr onclick="window.location.href='./patient-details.html?id=${p.id}'">
        <td>
          <div class="patient-info">
            <div class="patient-avatar">${initials}</div>
            <div>
              <span class="patient-name">${p.name}</span>
              <span class="patient-contact">${p.phone}</span>
            </div>
          </div>
        </td>
        <td>${p.cpf || '-'}</td>
        <td>${lastAppt}</td>
        <td><span class="badge ${badgeClass}">${stage}</span></td>
        <td>
          <button class="btn btn-outline" style="padding: 6px 10px; font-size: 0.8rem;" onclick="event.stopPropagation(); window.open('https://wa.me/55${p.phone.replace(/\\D/g,'')}', '_blank')">
             <i data-feather="message-circle" style="width: 14px; height: 14px;"></i> Chat
          </button>
        </td>
      </tr>
    `;
  }).join('');

  patientsTableBody.innerHTML = html;
  feather.replace();
}

function showErrorState(msg) {
  patientsTableBody.innerHTML = `
    <tr>
      <td colspan="5">
        <div class="empty-state glass-panel" style="border-color: var(--danger-color);">
          <i data-feather="alert-circle" style="color: var(--danger-color);"></i>
          <h3 style="color: var(--danger-color);">Erro ao carregar</h3>
          <p>${msg}</p>
        </div>
      </td>
    </tr>
  `;
  feather.replace();
}


// Search debouncing
let searchTimeout;
searchInput.addEventListener('input', (e) => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    loadPatients(e.target.value);
  }, 300);
});

// Init
document.addEventListener('DOMContentLoaded', () => {
  loadPatients();
  
  const style = document.createElement('style');
  style.textContent = `
    .spin { animation: spin 1s linear infinite; }
    @keyframes spin { 100% { transform: rotate(360deg); } }
  `;
  document.head.appendChild(style);
});
