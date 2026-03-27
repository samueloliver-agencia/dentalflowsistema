import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

// Configurações do Supabase para o projeto SmileFlow (ddnwijifcpduwwcvitec)
const SUPABASE_URL = 'https://ddnwijifcpduwwcvitec.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRkbndpamlmY3BkdXd3Y3ZpdGVjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2Mzg1MjUsImV4cCI6MjA5MDIxNDUyNX0.TtodZPctGaLjx7IZOKNtnWw7ZBH4iYmfX4aniYjwNhE';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
