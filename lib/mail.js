import nodemailer from 'nodemailer';

const clean = (v, max = 4000) => String(v ?? '').trim().slice(0, max);
const oneLine = (v) => clean(v, 200).replace(/[\r\n]+/g, ' ');

export async function sendForm(request, { subject, fields, required }) {
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: 'Bad request' }, { status: 400 }); }
  // Hidden field that only bots fill in.
  if (body.website) return Response.json({ ok: true });
  if (required.some((k) => !clean(body[k])) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(oneLine(body.email))) {
    return Response.json({ error: 'Please fill in every required field, with a valid email address.' }, { status: 400 });
  }
  const { NOTIFY_EMAIL_USER: user, NOTIFY_EMAIL_PASS: pass, NOTIFY_EMAIL_TO: to, SMTP_HOST, SMTP_PORT } = process.env;
  if (!user || !pass) {
    console.error('Email is not configured');
    return Response.json({ error: 'unavailable' }, { status: 503 });
  }
  const server = SMTP_HOST
    ? { host: SMTP_HOST, port: Number(SMTP_PORT) || 465, secure: (Number(SMTP_PORT) || 465) === 465 }
    : { service: user.split('@')[1] || 'gmail' };
  try {
    await nodemailer.createTransport({ ...server, auth: { user, pass } }).sendMail({
      from: { name: 'Rudra Harmony website', address: user },
      to: to || user,
      replyTo: oneLine(body.email),
      subject: oneLine(subject(body)),
      text: fields.map(([k, label]) => `${label}: ${clean(typeof body[k] === 'boolean' ? (body[k] ? 'Yes' : 'No') : body[k]) || '-'}`).join('\n\n'),
    });
    return Response.json({ ok: true });
  } catch (e) {
    console.error('Email failed', e?.code || e?.message);
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }
}
