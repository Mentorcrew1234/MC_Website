const { Resend } = require('resend');

const apiKey = process.env.RESEND_API_KEY;
const resend = apiKey ? new Resend(apiKey) : null;

// Sender address: defaults to onboarding@resend.dev for initial sandbox testing.
// In production with a verified domain (e.g. mentorcrew.co), configure RESEND_FROM_EMAIL
// (e.g., "MentorCrew Contact <notifications@mentorcrew.co>").
const DEFAULT_FROM = 'Website Contact <onboarding@resend.dev>';
const DEFAULT_TO = 'hello@mentorcrew.co';

async function sendContactNotification(contact) {
  if (!resend) {
    console.warn('[mailer] RESEND_API_KEY not configured. Skipping email notification.');
    return;
  }

  const fromEmail = process.env.RESEND_FROM_EMAIL || DEFAULT_FROM;
  const toEmail = process.env.NOTIFICATION_EMAIL || process.env.RESEND_TO_EMAIL || DEFAULT_TO;

  const { name, email, company, topic, message } = contact;

  await resend.emails.send({
    from: fromEmail,
    to: toEmail,
    reply_to: email,
    subject: `New contact form submission${topic ? `: ${topic}` : ''}`,
    text: `
Name: ${name}
Email: ${email}
Company: ${company || '-'}
Topic: ${topic || '-'}

Message:
${message}
    `.trim(),
    html: `
      <h3>New contact form submission</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Company:</strong> ${company || '-'}</p>
      <p><strong>Topic:</strong> ${topic || '-'}</p>
      <p><strong>Message:</strong></p>
      <p>${String(message || '').replace(/\n/g, '<br>')}</p>
    `,
  });
}

module.exports = { sendContactNotification };
