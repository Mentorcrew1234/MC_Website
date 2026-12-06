import mongoose from 'mongoose';

const HELP_OPTIONS = [
  'Learning Programs',
  'Staffing & Hiring',
  'Product Demo',
  'Partnership & Alliances',
  'Career Opportunities',
  'Something Else',
];

const DEFAULT_FROM = 'Website Contact <onboarding@resend.dev>';
const DEFAULT_TO = 'hello@mentorcrew.co';

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Enter a valid email'],
    },
    company: { type: String, trim: true, maxlength: 160, default: '' },
    topic: { type: String, enum: HELP_OPTIONS, default: 'Learning Programs' },
    message: { type: String, required: true, trim: true, maxlength: 3000 },
    ip: { type: String },
    userAgent: { type: String },
  },
  { timestamps: true }
);

const Contact =
  mongoose.models.Contact || mongoose.model('Contact', contactSchema);

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function connectMongoIfConfigured() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return false;
  if (mongoose.connection.readyState === 1) return true;
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 });
  return true;
}

async function sendResendEmail(contact) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn('[api/contact] RESEND_API_KEY not configured. Skipping email.');
    return { sent: false, reason: 'missing_api_key' };
  }

  const fromEmail = process.env.RESEND_FROM_EMAIL || DEFAULT_FROM;
  const toEmail =
    process.env.NOTIFICATION_EMAIL || process.env.RESEND_TO_EMAIL || DEFAULT_TO;

  const { name, email, company, topic, message } = contact;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: `New contact form submission${topic ? `: ${topic}` : ''}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || '-'}`,
        `Topic: ${topic || '-'}`,
        '',
        'Message:',
        message,
      ].join('\n'),
      html: `
        <h3>New contact form submission</h3>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Company:</strong> ${escapeHtml(company || '-')}</p>
        <p><strong>Topic:</strong> ${escapeHtml(topic || '-')}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      `,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Resend API error (${response.status}): ${errText}`);
  }

  const result = await response.json();
  return { sent: true, id: result.id };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res
      .status(405)
      .json({ success: false, message: 'Method not allowed' });
  }

  try {
    const body =
      typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const company = String(body.company || '').trim();
    const rawTopic = String(body.topic || '').trim();
    const topic = HELP_OPTIONS.includes(rawTopic) ? rawTopic : 'Learning Programs';
    const message = String(body.message || '').trim();

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required.',
      });
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Enter a valid email.',
      });
    }

    const payload = {
      name: name.slice(0, 120),
      email,
      company: company.slice(0, 160),
      topic,
      message: message.slice(0, 3000),
      ip: req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '',
      userAgent: req.headers['user-agent'] || '',
    };

    let savedId = null;
    let createdAt = new Date().toISOString();

    try {
      const connected = await connectMongoIfConfigured();
      if (connected) {
        const doc = await Contact.create(payload);
        savedId = doc._id;
        createdAt = doc.createdAt;
      }
    } catch (dbErr) {
      console.warn('[api/contact] MongoDB unavailable, continuing:', dbErr.message);
    }

    let emailResult = { sent: false };
    try {
      emailResult = await sendResendEmail(payload);
    } catch (mailErr) {
      console.error('[api/contact] Email notification failed:', mailErr.message);
    }

    if (!savedId && !emailResult.sent) {
      return res.status(503).json({
        success: false,
        message: 'Contact service is not configured yet. Please email hello@mentorcrew.co.',
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Thanks! We received your message.',
      data: {
        id: savedId || emailResult.id || null,
        createdAt,
      },
    });
  } catch (err) {
    console.error('[api/contact] Unexpected error:', err);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again.',
    });
  }
}
