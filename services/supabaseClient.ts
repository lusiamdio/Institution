import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Checks whether Supabase is configured with real non-placeholder credentials
export const isSupabaseConfigured = Boolean(
  url &&
  key &&
  !url.includes('your-project') &&
  !url.includes('unconfigured') &&
  key !== 'your_supabase_anon_key_here' &&
  key !== 'unconfigured'
);

// Safe fetch wrapper that intercepts network / DNS / offline failures,
// preventing unhandled "TypeError: Failed to fetch" crashes in the runtime environment.
const safeFetch: typeof fetch = async (input, init) => {
  try {
    return await fetch(input, init);
  } catch (err: any) {
    console.warn('[supabaseClient] Network fetch unavailable, activating sovereign offline fallback:', err?.message || err);
    return new Response(
      JSON.stringify({
        message: 'Authentication server temporarily offline. Sovereign clearance protocol activated.',
        error_description: 'Backend unreachable. Sovereign clearance protocol activated.',
        error: 'service_unavailable',
        status: 503,
      }),
      {
        status: 503,
        statusText: 'Service Unavailable',
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};

export const supabase = createClient(
  url || 'https://unconfigured.invalid',
  key || 'unconfigured',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: false, // Prevents background fetch storms against offline hosts
    },
    global: {
      fetch: safeFetch,
    },
  }
);

