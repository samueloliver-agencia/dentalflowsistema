import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://ddnwijifcpduwwcvitec.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRkbndpamlmY3BkdXd3Y3ZpdGVjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2Mzg1MjUsImV4cCI6MjA5MDIxNDUyNX0.TtodZPctGaLjx7IZOKNtnWw7ZBH4iYmfX4aniYjwNhE';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function testInsert() {
  const payload = {
    clinic_id: '00000000-0000-0000-0000-000000000001',
    name: 'Teste de Integração',
    phone: '11999999999',
    reminder_preference: 'whatsapp'
  };

  const { data, error } = await supabase.from('patients').insert([payload]).select();
  if (error) {
    console.error('ERRO:', error);
  } else {
    console.log('SUCESSO:', data);
  }
}

testInsert();
