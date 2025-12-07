import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://mupplxmrknfwdohnirkj.supabase.co'; // Get from Supabase dashboard
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im11cHBseG1ya25md2RvaG5pcmtqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3OTYxODcsImV4cCI6MjA3OTM3MjE4N30.aIs42EUTDtXs6sdToLAD4BcvwYEb01Q7jxSoKo4nA6g';         // Get from Supabase dashboard

export const supabase = createClient(supabaseUrl, supabaseAnonKey);