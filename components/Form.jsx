'use client';
import Link from 'next/link';
import { useState } from 'react';
import { links } from '../lib/content';

export default function Form({ action, button, done, children, extra = {}, check }) {
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  async function submit(e) {
    e.preventDefault();
    const problem = check?.();
    if (problem) { setError(problem); return; }
    setError(''); setState('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch(action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, ...extra }) });
      if (r.ok) { setState('done'); return; }
      const j = await r.json().catch(() => ({}));
      setError(r.status === 400 ? j.error : 'down');
    } catch { setError('down'); }
    setState('idle');
  }
  if (state === 'done') return <p className="form-done" role="status">{done}</p>;
  return (
    <form className="form" onSubmit={submit}>
      {children}
      <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      {error && <p className="form-error" role="alert">{error === 'down' ? <>That didn’t send. Your text is still here, so try again, or message us on <a href={links.instagram}>Instagram</a>.</> : error}</p>}
      <p className="form-note">We use your details only to deal with this request. See our <Link href="/privacy">privacy notice</Link>.</p>
      <button className="pill" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : button}</button>
    </form>
  );
}

export const Field = ({ label, name, type = 'text', rows, required = true, ...p }) => (
  <label>{label}{!required && <small> (optional)</small>}
    {rows ? <textarea name={name} rows={rows} required={required} maxLength={4000} {...p} /> : <input name={name} type={type} required={required} maxLength={200} {...p} />}
  </label>
);
