import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const { EMAIL_USER, EMAIL_PASS, EMAIL_RECEIVER } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS || !EMAIL_RECEIVER) {
    console.error('Contact form: email environment variables are not set');
    return bad('Message service is not configured.', 500);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return bad('Invalid request');
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const senderEmail = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || !senderEmail || !message) return bad('All fields are required');
  if (!EMAIL_RE.test(senderEmail)) return bad('Please enter a valid email address');
  if (name.length > 100 || senderEmail.length > 254 || message.length > 5000) return bad('Message is too long');

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${EMAIL_USER}>`,
      to: EMAIL_RECEIVER,
      replyTo: senderEmail,
      subject: `New message from ${name.replace(/[\r\n]+/g, ' ')}`,
      text: `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`,
      html: `
        <h2>New Portfolio Message</h2>
        <p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(senderEmail)}&gt;</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
        <hr>
        <p>Reply to: <a href="mailto:${escapeHtml(senderEmail)}">${escapeHtml(senderEmail)}</a></p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Email send error:', error);
    return bad('Failed to send message. Please try again later.', 500);
  }
}
