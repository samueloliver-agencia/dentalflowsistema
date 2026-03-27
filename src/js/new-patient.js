import { supabase } from './supabaseClient.js';

// Usaremos a clinic_id do mock inicial (inserida via seed.sql)
const CLINIC_ID = '00000000-0000-0000-0000-000000000001';

const form = document.getElementById('newPatientForm');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  // Show loading state
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i data-feather="loader" class="spin"></i> Salvando...';
  feather.replace();

  try {
    const formData = new FormData(form);
    const dataObj = Object.fromEntries(formData);
    
    // Tratamentos de dados
    const name = dataObj.name?.trim();
    const phone = dataObj.phone?.trim();
    
    if (!name || !phone) {
      alert("Nome e celular são obrigatórios!");
      return;
    }

    const payload = {
      clinic_id: CLINIC_ID,
      name: name,
      phone: phone,
      phone_landline: dataObj.phone_landline?.trim() || null,
      email: dataObj.email?.trim() || null,
      cpf: dataObj.cpf?.trim() || null,
      rg: dataObj.rg?.trim() || null,
      birth_date: dataObj.birth_date || null,
      gender: dataObj.gender || null, // male, female, other
      profession: dataObj.profession?.trim() || null,
      how_found: dataObj.how_found || null,
      is_foreign: dataObj.is_foreign === 'on', // checkbox is "on" if checked
      reminder_preference: dataObj.reminder_preference || 'whatsapp',
      notes: dataObj.notes?.trim() || null,
      
      // Endereço
      address_zip: dataObj.address_zip?.trim() || null,
      address_street: dataObj.address_street?.trim() || null,
      address_number: dataObj.address_number?.trim() || null,
      address_complement: dataObj.address_complement?.trim() || null,
      address_neighborhood: dataObj.address_neighborhood?.trim() || null,
      address_city: dataObj.address_city?.trim() || null,
      address_state: dataObj.address_state || null,
    };

    const { data, error } = await supabase
      .from('patients')
      .insert([payload])
      .select();

    if (error) {
      console.error('Insert error:', error);
      alert('Erro ao salvar paciente. Por favor, tente novamente.\\nDetalhes: ' + error.message);
    } else {
      alert('Paciente cadastrado com sucesso!');
      window.location.href = './patients.html';
    }
  } catch (err) {
    console.error('Exception on insert:', err);
    alert('Erro inesperado ocorreu. Tente novamente mais tarde.\\n' + err.message);
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i data-feather="save"></i> Salvar Paciente';
    feather.replace();
  }
});

// Auto-adicionar animacao spin
const style = document.createElement('style');
style.textContent = `
  .spin { animation: spin 1s linear infinite; }
  @keyframes spin { 100% { transform: rotate(360deg); } }
`;
document.head.appendChild(style);
