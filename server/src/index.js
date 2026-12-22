import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import multer from 'multer'
import rateLimit from 'express-rate-limit'

import contact from './routes/contact.js'
import courses from './routes/courses.js'
import auth from './routes/auth.js'
import certificates from './routes/certificates.js'
import admin from './routes/admin.js'
import { verifyDb } from './db.js'
import { purgeExpiredSessions } from './auth.js'

const app = express()
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY))

app.use(helmet())
app.use(cors({
  origin: (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',').map((s) => s.trim()),
  exposedHeaders: ['Content-Disposition'],
}))
app.use(express.json({ limit: '100kb' }))
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 300 }))

app.get('/api/health', (req, res) => res.json({ ok: true }))
app.use('/api/contact', contact)
app.use('/api/registrations', courses)
app.use('/api/auth', auth)
app.use('/api/certificates', certificates)
app.use('/api/admin', admin)

app.use((req, res) => res.status(404).json({ error: 'Not found' }))

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    const msg = err.code === 'LIMIT_FILE_SIZE' ? 'Photo must be 2 MB or smaller' : 'Invalid file upload'
    return res.status(400).json({ error: msg })
  }
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid request body' })
  if (err.status && err.status < 500) return res.status(err.status).json({ error: err.message })
  console.error(err)
  res.status(500).json({ error: 'Something went wrong. Please try again.' })
})

await verifyDb()
setInterval(() => purgeExpiredSessions().catch((e) => console.error('Session cleanup failed:', e.message)), 60 * 60 * 1000).unref()

const port = Number(process.env.PORT) || 5000
app.listen(port, () => console.log(`API running on http://localhost:${port}`))
