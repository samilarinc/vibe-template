import { authClientOptions, initSupabase, loadSupabaseConfigFromEnv } from '@msarinc/supabase';

const config = loadSupabaseConfigFromEnv();

/** False until EXPO_PUBLIC_SUPABASE_URL and _ANON_KEY are in .env; screens then explain what is missing. */
export const supabaseConfigured = !!config.url && !!config.anonKey;

// createClient throws on an empty URL, which would leave a blank page before Supabase is set up.
// A placeholder keeps the app usable; every request to it simply fails.
export const supabase = initSupabase(
    supabaseConfigured ? config : { url: 'http://localhost:54321', anonKey: 'not-configured' },
    authClientOptions()
);
