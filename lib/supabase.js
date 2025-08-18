
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Corrigido

const supabaseUrl = 'https://hkhhcowmgtsjzdkukfiu.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhraGhjb3dtZ3Rzanpka3VrZml1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUxNzkxMDQsImV4cCI6MjA3MDc1NTEwNH0.-zb47s1MhmkQ5bole0kDruQLZPQawEMEzZRV8tvPALw';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});