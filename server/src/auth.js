import crypto from 'node:crypto'
import jwt from 'jsonwebtoken'
import supabase, { must } from './db.js'

const secret = process.env.JWT_SECRET
if (!secret) throw new Error('JWT_SECRET is not set. Copy .env.example to .env and fill it in.')

export const SESSION_MINUTES = Number(process.env.SESSION_MINUTES) || 30
const SESSION_SECONDS = SESSION_MINUTES * 60

// Creates a session row and a JWT that expires after SESSION_MINUTES.
// user = { pk, userId, role }  (userId = client_id / student_id)
export async function createSession({ pk, userId, role }) {
  const jti = crypto.randomUUID()
  const expiresAt = new Date(Date.now() + SESSION_SECONDS * 1000)
  must(await supabase.from('sessions').insert({
    id: jti, role, user_pk: pk, user_id: userId, expires_at: expiresAt.toISOString(),
  }))
  const token = jwt.sign({ sub: String(pk), uid: userId, role }, secret, {
    expiresIn: SESSION_SECONDS,
    jwtid: jti,
  })
  return { token, expiresAt: expiresAt.toISOString(), expiresInSeconds: SESSION_SECONDS }
}

export async function requireAuth(req, res, next) {
  const fail = (msg = 'Your session has expired. Please log in again.') =>
    res.status(401).json({ error: msg, code: 'SESSION_EXPIRED' })

  const token = (req.headers.authorization || '').replace(/^Bearer /, '')
  let payload
  try {
    payload = jwt.verify(token, secret)
  } catch {
    return fail()
  }

  const session = must(await supabase.from('sessions')
    .select('id, expires_at')
    .eq('id', payload.jti)
    .is('revoked_at', null)
    .gt('expires_at', new Date().toISOString())
    .maybeSingle())
  if (!session) return fail()

  req.user = {
    pk: Number(payload.sub), userId: payload.uid, role: payload.role,
    sessionId: payload.jti, expiresAt: session.expires_at,
  }
  next()
}

export async function revokeSession(id) {
  must(await supabase.from('sessions')
    .update({ revoked_at: new Date().toISOString() })
    .eq('id', id)
    .is('revoked_at', null))
}

// Housekeeping: drop sessions that expired more than a day ago.
export async function purgeExpiredSessions() {
  must(await supabase.from('sessions')
    .delete()
    .lt('expires_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()))
}
