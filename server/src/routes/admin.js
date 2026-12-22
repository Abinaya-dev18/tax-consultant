import { Router } from 'express'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { z } from 'zod'
import supabase, { must } from '../db.js'
import { text, mobile, validate } from '../validate.js'
import { CERT_DIR } from './certificates.js'

const router = Router()

const sha = (s) => crypto.createHash('sha256').update(String(s)).digest()

// Staff-only. Send the key in the x-admin-key header. Disabled if ADMIN_KEY is not set.
router.use((req, res, next) => {
  const key = process.env.ADMIN_KEY
  if (!key) return res.status(404).json({ error: 'Not found' })
  if (!crypto.timingSafeEqual(sha(req.headers['x-admin-key'] ?? ''), sha(key))) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  next()
})

const TABLES = {
  enquiries: 'enquiries',
  registrations: 'course_registrations',
  clients: 'clients',
  students: 'students',
  certificates: 'certificates',
}

router.get('/:resource', async (req, res) => {
  const table = TABLES[req.params.resource]
  if (!table) return res.status(404).json({ error: 'Unknown resource' })
  const rows = must(await supabase.from(table).select('*').order('id', { ascending: false }).limit(500))
  rows.forEach((r) => delete r.password_hash)
  res.json(rows)
})

// Link a PDF (already copied into the certificates folder) to a registration number + mobile.
const certSchema = z.object({
  reg: text('Registration number', 50),
  mobile: mobile(),
  fileName: text('File name', 200),
})

router.post('/certificates', validate(certSchema), async (req, res) => {
  const { reg, mobile, fileName } = req.data
  const name = path.basename(fileName)
  if (!fs.existsSync(path.join(CERT_DIR, name))) {
    return res.status(400).json({ error: `File "${name}" not found in the certificates folder.` })
  }
  must(await supabase.from('certificates').upsert(
    { reg_no: reg.toUpperCase(), mobile, file_name: name },
    { onConflict: 'reg_no,mobile' }
  ))
  res.status(201).json({ ok: true })
})

export default router
