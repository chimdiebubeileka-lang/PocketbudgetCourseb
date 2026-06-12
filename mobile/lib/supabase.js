import { createClient } from '@supabase/supabase-js';

// Hardcoded for web (from .env.local)
const supabaseUrl = 'https://vgtwlynrhgcrsthtdpgn.supabase.co';
const supabaseAnonKey = 'sb_publishable_vCagNea8oywDapyhabS7CQ_y3SKDqcU';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found.');
}

// Create Supabase client with AsyncStorage for session persistence
let supabase;

try {
  // Import AsyncStorage only on client side
  let storage = undefined;
  
  if (typeof window !== 'undefined') {
    // Client-side only
    const AsyncStorage = require('@react-native-async-storage/async-storage').default;
    storage = AsyncStorage;
  }

  supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      storage: storage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });
} catch (error) {
  console.error('Failed to initialize Supabase client:', error);
}

export { supabase };
export default supabase;




