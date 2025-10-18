import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';


const supabaseUrl = 'https://soofpxmjuugbjmfyxscc.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNvb2ZweG1qdXVnYmptZnl4c2NjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3Mjc1MjQsImV4cCI6MjA3NjMwMzUyNH0.zLAne4LgKOcnirDlekUVNy65cnxPHHO6Hx77exyanU0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});