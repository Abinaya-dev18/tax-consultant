import { z } from 'zod'

export const text = (label, max = 200) =>
  z.string({ required_error: `${label} is required` }).trim().min(1, `${label} is required`).max(max, `${label} is too long`)

export const optional = (max = 200) => z.string().trim().max(max).default('')

export const mobile = (label = 'Mobile number') =>
  z.string({ required_error: `${label} is required` })
    .transform((v) => v.replace(/\D/g, '').slice(-10))
    .pipe(z.string().length(10, `Enter a valid 10-digit ${label.toLowerCase()}`))

export const optionalMobile = () =>
  z.string().default('').transform((v) => v.replace(/\D/g, '').slice(-10))
    .refine((v) => v === '' || v.length === 10, 'Enter a valid 10-digit mobile number')

export const email = () =>
  z.string({ required_error: 'Email is required' }).trim().toLowerCase().email('Enter a valid email address').max(200)

export const password = () =>
  z.string({ required_error: 'Password is required' })
    .min(8, 'Password must be at least 8 characters')
    .max(72, 'Password must be at most 72 characters')

// Puts the parsed body on req.data, or answers 400 with the first problem.
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body)
  if (!result.success) return res.status(400).json({ error: result.error.issues[0].message })
  req.data = result.data
  next()
}
