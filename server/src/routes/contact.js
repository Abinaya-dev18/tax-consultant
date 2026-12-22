import { Router } from 'express'
import { z } from 'zod'
import supabase, { must } from '../db.js'
import { validate, text, mobile, email } from '../validate.js'
import { notify } from '../mail.js'

const router = Router()

const schema = z.object({
  name: text('Name'),
  mobile: mobile(),
  email: email(),
  subject: text('Subject'),
  message: text('Message', 3000),
})

router.post('/', validate(schema), async (req, res) => {
  const d = req.data
  must(await supabase.from('enquiries').insert({
    name: d.name, mobile: d.mobile, email: d.email, subject: d.subject, message: d.message,
  }))
  notify(`New enquiry: ${d.subject.replace(/[\r\n]+/g, ' ')}`, d)
  res.status(201).json({ ok: true })
})

export default router
