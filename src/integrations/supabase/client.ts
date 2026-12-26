import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './types';
import { brokeredPreviewStorage } from './previewAuthStorage';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

function createMockSupabaseClient(): SupabaseClient<Database> {
  console.warn('[AI Studio] Supabase env vars not configured — using offline mock client');

  const notConfiguredError = new Error(
    'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in your environment.'
  );

  const createQueryBuilder = () => {
    const resolved = { data: [], error: null };
    const singleResolved = { data: null, error: null };
    const builder: Record<string, unknown> = {
      select: () => builder,
      insert: () => builder,
      update: () => builder,
      delete: () => builder,
      upsert: () => builder,
      eq: () => builder,
      neq: () => builder,
      order: () => builder,
      limit: () => builder,
      single: () => Promise.resolve(singleResolved),
      maybeSingle: () => Promise.resolve(singleResolved),
      then: (onFulfilled?: (value: typeof resolved) => unknown, onRejected?: (reason: unknown) => unknown) =>
        Promise.resolve(resolved).then(onFulfilled, onRejected),
    };
    return builder;
  };

  return {
    auth: {
      onAuthStateChange: () => ({
        data: { subscription: { unsubscribe: () => {} } },
      }),
      getSession: async () => ({ data: { session: null }, error: null }),
      signUp: async () => ({ data: { user: null, session: null }, error: notConfiguredError }),
      signInWithPassword: async () => ({ data: { user: null, session: null }, error: notConfiguredError }),
      signOut: async () => ({ error: null }),
    },
    from: () => createQueryBuilder(),
    storage: {
      from: () => ({
        upload: async () => ({ data: null, error: notConfiguredError }),
        getPublicUrl: () => ({ data: { publicUrl: '' } }),
      }),
    },
  } as unknown as SupabaseClient<Database>;
}

// Import the supabase client like this:
// import { supabase } from "@/integrations/supabase/client";

export const supabase: SupabaseClient<Database> =
  SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY
    ? createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          storage: brokeredPreviewStorage(),
          persistSession: true,
          autoRefreshToken: true,
        },
      })
    : createMockSupabaseClient();