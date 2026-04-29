import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { name, email, subject, message } = await req.json();

  if (!name || !email || !subject || !message) {
    return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
  }

  // TODO: integrate an email provider (e.g. Resend, SendGrid, Nodemailer)
  // For now, log and return success so the form works end-to-end.
  console.log('Contact form submission:', { name, email, subject, message });

  return NextResponse.json({ success: true });
}
