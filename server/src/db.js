import { createClient } from '@supabase/supabase-js'

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env
if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set. Copy .env.example to .env and fill them in.')
}

// Server-side client using the secret service_role key (bypasses Row Level Security).
// Our own JWT login is used for users, so Supabase Auth is not involved.
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
})

export const isDuplicate = (error) => error?.code === '23505' // unique_violation

// Turns a Supabase { data, error } result into data, or throws a real Error.
export function must({ data, error }) {
  if (error) {
    const err = new Error(error.message || 'Database error')
    err.code = error.code
    err.details = error.details
    throw err
  }
  return data
}

// Called at start-up: fails early with a clear message if the tables are missing.
export async function verifyDb() {
  const { error } = await supabase.from('sessions').select('id').limit(1)
  if (!error) return
  if (error.code === 'PGRST205' || error.code === '42P01') {
    throw new Error('Database tables not found. Run server/supabase/schema.sql in the Supabase SQL Editor first.')
  }
  throw new Error(`Cannot reach Supabase: ${error.message}. Check SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.`)
}

export default supabase
