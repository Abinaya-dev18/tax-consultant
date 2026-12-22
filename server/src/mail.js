import nodemailer from 'nodemailer'

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, NOTIFY_EMAIL } = process.env

const transport = SMTP_HOST
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT || 587),
      secure: Number(SMTP_PORT) === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    })
  : null

// Fire-and-forget: a mail problem must never fail the user's request.
export async function notify(subject, fields) {
  if (!transport || !NOTIFY_EMAIL) return
  const body = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join('\n')
  try {
    await transport.sendMail({ from: MAIL_FROM || SMTP_USER, to: NOTIFY_EMAIL, subject, text: body })
  } catch (err) {
    console.error('Mail failed:', err.message)
  }
}
