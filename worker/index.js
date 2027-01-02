/**
 * Cloudflare Worker: Yuva Bharat Technologies
 * Serves static assets via env.ASSETS and handles POST /api/submit
 * for Contact & Careers forms using the native send_email binding.
 *
 * Free plan ($0/month): send_email is locked via destination_address
 * to the verified account inbox (vipin.duhoon@yuvabharattechnologies.com).
 */

const MAX_BODY_BYTES = 20_000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMAIL_RULE = '============================================================';
const EMAIL_SUBRULE = '------------------------------------------------------------';

const ALLOWED_ORIGINS = new Set([
  'https://yuvabharattechnologies.com',
  'https://www.yuvabharattechnologies.com',
]);

const jsonResponse = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });

const cleanLine = (value, maxLen = 200) =>
  String(value ?? '')
    .replace(/[\r\n\u0000-\u001f\u007f]+/g, ' ')
    .trim()
    .slice(0, maxLen);

const cleanBlock = (value, maxLen = 5000) =>
  String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]+/g, '')
    .trim()
    .slice(0, maxLen);

const escapeHtml = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[ch]);

const formatTimestamp = () => {
  try {
    return new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    }) + ' IST';
  } catch {
    return new Date().toISOString();
  }
};

const isAllowedOrigin = (request) => {
  const origin = request.headers.get('Origin');
  if (!origin) return true; // Same-origin or non-browser client without Origin header
  try {
    const reqUrl = new URL(request.url);
    const originUrl = new URL(origin);
    if (originUrl.origin === reqUrl.origin) return true;
    if (ALLOWED_ORIGINS.has(originUrl.origin)) return true;
    if (originUrl.hostname.endsWith('.workers.dev')) return true;
    if (originUrl.hostname === 'localhost' || originUrl.hostname === '127.0.0.1') return true;
    return false;
  } catch {
    return false;
  }
};

const renderHtmlEmail = ({ heading, badge, sections, messageHeading, message, footerNote, sourceLabel, timestamp }) => {
  const sectionHtml = sections
    .map(
      (section) => `
      <tr>
        <td style="padding: 18px 28px 0;">
          <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #0B1F3A; border-bottom: 1px solid #E2E8F0; padding-bottom: 6px; margin-bottom: 10px;">
            ${escapeHtml(section.title)}
          </div>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
            ${section.rows
              .map(
                ([label, value]) => `
              <tr>
                <td style="padding: 5px 12px 5px 0; width: 155px; vertical-align: top; font-size: 13px; color: #475569; font-weight: 600;">${escapeHtml(label)}</td>
                <td style="padding: 5px 0; vertical-align: top; font-size: 13px; color: #0F172A; word-break: break-word;">${escapeHtml(value)}</td>
              </tr>`
              )
              .join('')}
          </table>
        </td>
      </tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>${escapeHtml(heading)}</title></head>
<body style="margin: 0; padding: 24px 12px; background: #F1F5F9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #0F172A;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 640px; margin: 0 auto; background: #FFFFFF; border-radius: 10px; overflow: hidden; border: 1px solid #E2E8F0;">
    <tr>
      <td style="background: #0B1F3A; padding: 22px 28px; border-bottom: 4px solid #F4B400;">
        <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #F4B400; margin-bottom: 6px;">${escapeHtml(badge)}</div>
        <h1 style="margin: 0; font-size: 20px; font-weight: 700; color: #FFFFFF; line-height: 1.3;">${escapeHtml(heading)}</h1>
      </td>
    </tr>
    ${sectionHtml}
    <tr>
      <td style="padding: 20px 28px 0;">
        <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #0B1F3A; border-bottom: 1px solid #E2E8F0; padding-bottom: 6px; margin-bottom: 10px;">
          ${escapeHtml(messageHeading)}
        </div>
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-left: 3px solid #0B1F3A; border-radius: 6px; padding: 14px 16px; font-size: 14px; line-height: 1.6; color: #0F172A; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </td>
    </tr>
    <tr>
      <td style="padding: 20px 28px 24px;">
        <div style="border-top: 1px solid #E2E8F0; padding-top: 12px; font-size: 12px; color: #64748B; line-height: 1.55;">
          <div><strong>Note:</strong> ${escapeHtml(footerNote)}</div>
          <div><strong>Submitted From:</strong> ${escapeHtml(sourceLabel)}</div>
          <div><strong>Received On:</strong> ${escapeHtml(timestamp)}</div>
        </div>
      </td>
    </tr>
  </table>
</body>
</html>`;
};

const buildContactEmail = (payload, timestamp) => {
  const name = cleanLine(payload.name, 120);
  const email = cleanLine(payload.email, 180);
  const company = cleanLine(payload.company, 160);
  const phone = cleanLine(payload.phone, 40);
  const category = cleanLine(payload.category || 'Engineering Enquiry', 120);
  const stage = cleanLine(payload.stage, 120);
  const docRef = cleanLine(payload.docRef, 400);
  const message = cleanBlock(payload.message, 5000);

  if (name.length < 2) return { error: 'Please enter your full name.' };
  if (!EMAIL_RE.test(email)) return { error: 'Please enter a valid work email address.' };
  if (message.length < 10) return { error: 'Please briefly describe your project (at least 10 characters).' };

  const subject = `[Project Enquiry] ${category} | ${company || name}${stage ? ` (${stage})` : ''}`.slice(0, 200);
  const text = [
    EMAIL_RULE,
    'PROJECT ENQUIRY | YUVA BHARAT TECHNOLOGIES',
    EMAIL_RULE,
    '',
    'CONTACT DETAILS',
    EMAIL_SUBRULE,
    `Full Name         : ${name}`,
    `Work Email        : ${email}`,
    `Company / Org     : ${company || 'Not provided'}`,
    `Callback Phone    : ${phone || 'Not provided'}`,
    '',
    'PROJECT DETAILS',
    EMAIL_SUBRULE,
    `Category          : ${category}`,
    `Project Stage     : ${stage || 'Not specified'}`,
    `Spec / Doc Ref    : ${docRef || 'Not provided'}`,
    '',
    'PROJECT DESCRIPTION',
    EMAIL_SUBRULE,
    message,
    '',
    EMAIL_SUBRULE,
    'Reply-To          : Simply reply to this email to reach the sender directly.',
    'Submitted From    : Contact Form (yuvabharattechnologies.com/contact/)',
    `Received On       : ${timestamp}`,
    EMAIL_RULE,
  ].join('\n');

  const html = renderHtmlEmail({
    badge: 'Yuva Bharat Technologies • Project Enquiry',
    heading: `${category} — ${company || name}`,
    sections: [
      {
        title: 'Contact Details',
        rows: [
          ['Full Name', name],
          ['Work Email', email],
          ['Company / Org', company || 'Not provided'],
          ['Callback Phone', phone || 'Not provided'],
        ],
      },
      {
        title: 'Project Details',
        rows: [
          ['Category', category],
          ['Project Stage', stage || 'Not specified'],
          ['Spec / Doc Ref', docRef || 'Not provided'],
        ],
      },
    ],
    messageHeading: 'Project Description',
    message,
    footerNote: 'Reply directly to this email to respond to the sender.',
    sourceLabel: 'Contact Form (yuvabharattechnologies.com/contact/)',
    timestamp,
  });

  return {
    replyTo: { email, name },
    subject,
    text,
    html,
  };
};

const buildCareerEmail = (payload, timestamp) => {
  const name = cleanLine(payload.name, 120);
  const email = cleanLine(payload.email, 180);
  const phone = cleanLine(payload.phone, 40);
  const role = cleanLine(payload.role || 'General Application', 140);
  const exp = cleanLine(payload.exp, 80);
  const resumeRef = cleanLine(payload.resumeRef, 400);
  const note = cleanBlock(payload.note, 5000);

  if (name.length < 2) return { error: 'Please enter your full name.' };
  if (!EMAIL_RE.test(email)) return { error: 'Please enter a valid email address.' };
  if (note.length < 15) return { error: 'Please share a brief introduction or relevant experience (at least 15 characters).' };

  const subject = `[Career Application] ${role} | ${name}${exp ? ` (${exp})` : ''}`.slice(0, 200);
  const text = [
    EMAIL_RULE,
    'CAREER APPLICATION | YUVA BHARAT TECHNOLOGIES',
    EMAIL_RULE,
    '',
    'CANDIDATE DETAILS',
    EMAIL_SUBRULE,
    `Full Name          : ${name}`,
    `Email Address      : ${email}`,
    `Phone Number       : ${phone || 'Not provided'}`,
    '',
    'ROLE & PROFILE',
    EMAIL_SUBRULE,
    `Role / Track       : ${role}`,
    `Experience Level   : ${exp || 'Not specified'}`,
    `Resume / Portfolio : ${resumeRef || 'Not provided'}`,
    '',
    'INTRODUCTION & RELEVANT WORK',
    EMAIL_SUBRULE,
    note,
    '',
    EMAIL_SUBRULE,
    'Reply-To           : Simply reply to this email to reach the candidate directly.',
    'Submitted From     : Careers Form (yuvabharattechnologies.com/careers/)',
    `Received On        : ${timestamp}`,
    EMAIL_RULE,
  ].join('\n');

  const html = renderHtmlEmail({
    badge: 'Yuva Bharat Technologies • Career Application',
    heading: `${role} — ${name}`,
    sections: [
      {
        title: 'Candidate Details',
        rows: [
          ['Full Name', name],
          ['Email Address', email],
          ['Phone Number', phone || 'Not provided'],
        ],
      },
      {
        title: 'Role & Profile',
        rows: [
          ['Role / Track', role],
          ['Experience Level', exp || 'Not specified'],
          ['Resume / Portfolio', resumeRef || 'Not provided'],
        ],
      },
    ],
    messageHeading: 'Introduction & Relevant Work',
    message: note,
    footerNote: 'Reply directly to this email to respond to the candidate or request a CV attachment.',
    sourceLabel: 'Careers Form (yuvabharattechnologies.com/careers/)',
    timestamp,
  });

  return {
    replyTo: { email, name },
    subject,
    text,
    html,
  };
};

const handleSubmit = async (request, env) => {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
  }

  if (!isAllowedOrigin(request)) {
    console.warn(JSON.stringify({ event: 'form_origin_rejected', origin: request.headers.get('Origin') || '' }));
    return jsonResponse({ ok: false, error: 'Origin not allowed.' }, 403);
  }

  const contentType = request.headers.get('Content-Type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse({ ok: false, error: 'Expected JSON request body.' }, 415);
  }

  const rawBody = await request.text();
  if (rawBody.length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'Submission is too large.' }, 413);
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload.' }, 400);
  }

  if (!payload || typeof payload !== 'object') {
    return jsonResponse({ ok: false, error: 'Invalid submission data.' }, 400);
  }

  // Honeypot spam trap: silently succeed so bots stop retrying
  if (cleanLine(payload._gotcha, 100)) {
    console.log(JSON.stringify({ event: 'form_honeypot_blocked', formType: cleanLine(payload.formType, 20) }));
    return jsonResponse({ ok: true });
  }

  const formType = cleanLine(payload.formType, 20).toLowerCase();
  const timestamp = formatTimestamp();
  const built =
    formType === 'contact'
      ? buildContactEmail(payload, timestamp)
      : formType === 'career'
        ? buildCareerEmail(payload, timestamp)
        : { error: 'Unknown form type.' };

  if (built.error) {
    return jsonResponse({ ok: false, error: built.error }, 400);
  }

  const recipientEmail = env.RECIPIENT_EMAIL || 'vipin.duhoon@yuvabharattechnologies.com';
  const senderEmail = env.SENDER_EMAIL || 'noreply@yuvabharattechnologies.com';
  const senderName = env.SENDER_NAME || 'Yuva Bharat Technologies Website';

  try {
    const result = await env.EMAIL.send({
      from: { email: senderEmail, name: senderName },
      to: recipientEmail,
      replyTo: built.replyTo,
      subject: built.subject,
      text: built.text,
      html: built.html,
    });

    console.log(
      JSON.stringify({
        event: 'form_email_sent',
        formType,
        messageId: result?.messageId || null,
      })
    );
    return jsonResponse({ ok: true, id: result?.messageId || null });
  } catch (err) {
    const code = err && typeof err === 'object' && 'code' in err ? err.code : 'UNKNOWN';
    console.error(
      JSON.stringify({
        event: 'form_email_failed',
        formType,
        code,
        message: err instanceof Error ? err.message : String(err),
      })
    );
    return jsonResponse(
      { ok: false, error: 'Unable to send email automatically right now. Please use the email draft link below.' },
      502
    );
  }
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/submit') {
      return handleSubmit(request, env);
    }
    if (url.pathname.startsWith('/api/')) {
      return jsonResponse({ ok: false, error: 'Not found.' }, 404);
    }
    return env.ASSETS.fetch(request);
  },
};
