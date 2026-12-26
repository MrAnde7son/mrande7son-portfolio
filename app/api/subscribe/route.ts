import { NextResponse } from 'next/server'

const MAX_MESSAGE_LENGTH = 2000
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  const message = typeof body?.message === 'string' ? body.message.trim() : ''

  if (!email) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 })
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return NextResponse.json(
      { error: 'Please enter a valid email address' },
      { status: 400 }
    )
  }

  const apiKey = process.env.RESEND_API_KEY
  // Kept out of the source: this repository is public.
  const recipient = process.env.CONTACT_EMAIL
  if (!apiKey || !recipient) {
    console.error('RESEND_API_KEY or CONTACT_EMAIL is not set')
    return NextResponse.json(
      { error: 'Server configuration error' },
      { status: 500 }
    )
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Portfolio <onboarding@resend.dev>',
      to: [recipient],
      reply_to: email,
      subject: `New message from ${email}`,
      // The submitted text is delivered as plain text, never interpolated
      // into HTML, so there is nothing for a sender to inject into.
      text: message.slice(0, MAX_MESSAGE_LENGTH) || 'No message provided.',
    }),
  })

  if (!res.ok) {
    const text = await res.text()
    console.error('Failed to send email', text)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
