// ============================================================
//  server.js: Prajwal Subedi Portfolio
//  Node.js + Express static server + small JSON API
//  Run: node server.js  |  Dev: npm run dev
// ============================================================
'use strict';

require('dotenv').config();
const path = require('path');
const express = require('express');
const rateLimit = require('express-rate-limit');
const { Resend } = require('resend');
const portfolioData = require('./public/js/config/portfolioData.js');

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

// ── Core settings ──────────────────────────────────────────
app.disable('x-powered-by');
app.set('trust proxy', 1);

// ── Security headers ───────────────────────────────────────
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  res.setHeader('Content-Security-Policy', [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    'font-src https://fonts.gstatic.com',
    "img-src 'self' data:",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'"
  ].join('; '));
  next();
});

// ── Body parsing ───────────────────────────────────────────
app.use(express.json({ limit: '16kb' }));

// ── Static site ────────────────────────────────────────────
const LONG_CACHE = new Set(['.jpg', '.jpeg', '.png', '.webp', '.svg', '.ico', '.pdf']);

app.use(express.static(PUBLIC_DIR, {
  extensions: ['html'],
  setHeaders(res, filePath) {
    const ext = path.extname(filePath).toLowerCase();
    res.setHeader(
      'Cache-Control',
      LONG_CACHE.has(ext) ? 'public, max-age=86400' : 'public, max-age=0, must-revalidate'
    );
  }
}));

// ── Helpers ────────────────────────────────────────────────
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
));
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// Rate limiter for the contact form: max 5 messages per 15 min per IP
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many messages sent. Please try again later.' }
});

// ── API: portfolio data ────────────────────────────────────
app.get('/api/portfolio', (req, res) => {
  res.json({ success: true, data: portfolioData });
});

app.get('/api/portfolio/projects', (req, res) => {
  const query = typeof req.query.category === 'string' ? req.query.category.trim().toLowerCase() : '';
  const all = portfolioData.projects || [];
  const projects = query
    ? all.filter(project => String(project.category || '').toLowerCase().includes(query))
    : all;
  res.json({ success: true, count: projects.length, data: projects });
});

app.get('/api/portfolio/skills', (req, res) => {
  res.json({ success: true, data: portfolioData.skills });
});

// ── API: health ────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Prajwal Subedi Portfolio API',
    timestamp: new Date().toISOString(),
    uptime: Math.round(process.uptime())
  });
});

// ── API: contact form ──────────────────────────────────────
app.post('/api/contact', contactLimiter, async (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const website = typeof body.website === 'string' ? body.website.trim() : '';

  // Honeypot: silently accept bot submissions without sending mail
  if (website) return res.json({ success: true });

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string'
    ? body.subject.replace(/[\r\n]+/g, ' ').trim()
    : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are required.' });
  }
  if (name.length > 100) {
    return res.status(400).json({ error: 'Name must be 100 characters or fewer.' });
  }
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  if (subject.length > 150) {
    return res.status(400).json({ error: 'Subject must be 150 characters or fewer.' });
  }
  if (message.length > 2000) {
    return res.status(400).json({ error: 'Message must be 2,000 characters or fewer.' });
  }

  if (!resend) {
    console.error('Contact form unavailable: RESEND_API_KEY is not set.');
    return res.status(503).json({ error: 'The contact form is temporarily unavailable. Please email me directly.' });
  }

  const ownerEmail = process.env.EMAIL_USER || portfolioData.profile.email;
  const sender = process.env.MAIL_FROM || 'onboarding@resend.dev';
  const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kathmandu' });

  const emailPayload = {
    from: `Portfolio Contact <${sender}>`,
    to: ownerEmail,
    replyTo: email,
    subject: `Portfolio message: ${subject || '(no subject)'}`,
    html: `
      <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;background:#f8f6f0;color:#0b1f4d;border-radius:14px;overflow:hidden;border:1px solid #e3dfd4">
        <div style="background:#0b1f4d;padding:24px 32px">
          <p style="margin:0;color:#ffc83d;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase">Prajwal Subedi · Portfolio</p>
          <h2 style="margin:6px 0 0;color:#ffffff;font-size:22px">New message from your website</h2>
          <p style="margin:6px 0 0;color:#c8d4f5;font-size:13px">${escapeHtml(timestamp)} (NPT)</p>
        </div>
        <div style="padding:28px 32px">
          <table style="width:100%;border-collapse:collapse;font-size:15px">
            <tr><td style="padding:8px 0;color:#46506b;width:96px">From</td><td style="padding:8px 0"><strong>${escapeHtml(name)}</strong></td></tr>
            <tr><td style="padding:8px 0;color:#46506b">Email</td><td style="padding:8px 0"><a href="mailto:${escapeHtml(email)}" style="color:#2148c0">${escapeHtml(email)}</a></td></tr>
            <tr><td style="padding:8px 0;color:#46506b">Subject</td><td style="padding:8px 0">${escapeHtml(subject || '(no subject)')}</td></tr>
          </table>
          <hr style="border:none;border-top:1px solid #e3dfd4;margin:18px 0"/>
          <h3 style="margin:0 0 10px;color:#0b1f4d;font-size:15px">Message</h3>
          <p style="margin:0;line-height:1.75;white-space:pre-wrap;background:#ffffff;padding:16px;border-radius:10px;border-left:4px solid #ff7a30">${escapeHtml(message)}</p>
        </div>
      </div>`
  };

  try {
    // Resend reports failures in `error` instead of throwing
    const { error } = await resend.emails.send(emailPayload);
    if (error) throw new Error(error.message || 'Resend rejected the message.');
    res.json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Contact mail error:', error.message);
    res.status(502).json({ error: 'The message could not be sent right now. Please try again later or email me directly.' });
  }
});

// ── API 404 (must come after all /api routes) ──────────────
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Not found.' });
});

// ── Everything else: real 404 page ─────────────────────────
app.use((req, res) => {
  if (req.method === 'GET' || req.method === 'HEAD') {
    return res.status(404).sendFile(path.join(PUBLIC_DIR, '404.html'));
  }
  res.status(404).json({ error: 'Not found.' });
});

// ── Error handler (malformed JSON, oversized bodies, etc.) ─
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error && (error.type === 'entity.parse.failed' || error instanceof SyntaxError)) {
    return res.status(400).json({ error: 'Invalid JSON in the request body.' });
  }
  if (error && error.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request body is too large.' });
  }
  console.error('Unhandled error:', error);
  res.status(500).json({ error: 'Something went wrong. Please try again.' });
});

// ── Start ──────────────────────────────────────────────────
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`\nPrajwal Subedi portfolio running at http://localhost:${PORT}`);
    console.log('API: GET /api/health · GET /api/portfolio · POST /api/contact\n');
  });
}

module.exports = app;
