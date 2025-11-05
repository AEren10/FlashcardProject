/**
 * Supabase Client
 * Initializes and exports the Supabase client instance
 */

import { createClient } from "@supabase/supabase-js";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SUPABASE_CONFIG, AUTH_CONFIG } from "./config";

/**
 * Create Supabase client with AsyncStorage for session persistence
 */
const supabase = createClient(
  SUPABASE_CONFIG.url,
  SUPABASE_CONFIG.anonKey,
  {
    auth: {
      ...AUTH_CONFIG,
      storage: AsyncStorage, // Use AsyncStorage for React Native
    },
  }
);

export default supabase;
