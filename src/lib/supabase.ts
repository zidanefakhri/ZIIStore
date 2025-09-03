import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase URL and Anon Key must be provided!');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Function to test connection
export const testConnection = async () => {
  try {
    const { data, error } = await supabase.from('test').select('*').limit(1);
    
    if (error) {
      return {
        connected: false,
        error: error.message
      };
    }
    
    return {
      connected: true,
      data
    };
  } catch (error) {
    return {
      connected: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};