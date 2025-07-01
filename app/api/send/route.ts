import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
//import dotenv from 'dotenv';
//dotenv.config();


export async function POST(request: Request) {
  try {
    const { name, email: senderEmail, message } = await request.json();

    // Validate input
    if (!name || !senderEmail || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Configure transporter (using Gmail)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Compose email
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,  // Your email as sender
      to: process.env.EMAIL_RECEIVER,  // Where to deliver
      replyTo: senderEmail,  // So you can reply directly to the visitor
      subject: `New message from ${name}`,
      text: `
        Name: ${name}
        Email: ${senderEmail}
        Message: ${message}
      `,
      html: `
        <h2>New Portfolio Message</h2>
        <p><strong>From:</strong> ${name} &lt;${senderEmail}&gt;</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p>Reply to: <a href="mailto:${senderEmail}">${senderEmail}</a></p>
      `,
    });

    return NextResponse.json(
      { success: true },
      { status: 200 }
    );
  } catch (error) {
    console.error('Email send error:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}

console.log('EMAIL_USER:', process.env.EMAIL_USER);
console.log('EMAIL_PASS length:', process.env.EMAIL_PASS?.length);
