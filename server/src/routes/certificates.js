import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import fs from 'node:fs'
import path from 'node:path'
import { z } from 'zod'
import supabase, { must } from '../db.js'
import { text, mobile, validate } from '../validate.js'

const router = Router()

export const CERT_DIR = path.resolve(process.env.CERT_DIR || 'certificates')
fs.mkdirSync(CERT_DIR, { recursive: true })

// Tight limit: stops anyone guessing registration numbers.
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { error: 'Too many attempts. Please try again in a few minutes.' },
})

const schema = z.object({ reg: text('Registration number', 50), mobile: mobile() })

router.post('/download', limiter, validate(schema), async (req, res) => {
  const { reg, mobile } = req.data
  const row = must(await supabase.from('certificates')
    .select('file_name')
    .eq('reg_no', reg.toUpperCase())
    .eq('mobile', mobile)
    .maybeSingle())
  const file = row && path.join(CERT_DIR, path.basename(row.file_name))

  if (!file || !fs.existsSync(file)) {
    return res.status(404).json({ error: 'No certificate found for these details. Please contact the office.' })
  }
  res.download(file)
})

export default router
