'use client';
import { useEffect, useState } from 'react';
import Form, { Field } from './Form';
import { deposit } from '../lib/content';

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export default function BookingForm() {
  const [today, setToday] = useState(null);
  const [step, setStep] = useState(0);
  const [date, setDate] = useState('');
  const [meditation, setMeditation] = useState(true);
  useEffect(() => { const d = new Date(); d.setHours(0, 0, 0, 0); setToday(d);
    // Open on the first month that still has a Friday, Saturday or Sunday left.
    const n = new Date(d); do n.setDate(n.getDate() + 1); while (![0, 5, 6].includes(n.getDay()));
    if (n.getMonth() !== d.getMonth()) setStep(1); }, []);

  let cal = null;
  if (today) {
    const first = new Date(today.getFullYear(), today.getMonth() + step, 1);
    const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const lead = (first.getDay() + 6) % 7;
    cal = (
      <div className="cal">
        <div className="cal-head">
          <button type="button" onClick={() => setStep(step - 1)} disabled={step === 0} aria-label="Previous month">‹</button>
          <strong aria-live="polite">{first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</strong>
          <button type="button" onClick={() => setStep(step + 1)} disabled={step === 6} aria-label="Next month">›</button>
        </div>
        <div className="cal-grid">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <span key={d}>{d}</span>)}
          {Array.from({ length: lead }, (_, i) => <span key={`x${i}`} />)}
          {Array.from({ length: count }, (_, i) => {
            const d = new Date(first.getFullYear(), first.getMonth(), i + 1);
            const free = [0, 5, 6].includes(d.getDay()) && d > today;
            return <button type="button" key={i} disabled={!free} aria-pressed={date === iso(d)} aria-label={d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })} onClick={() => setDate(iso(d))}>{i + 1}</button>;
          })}
        </div>
      </div>
    );
  }
  const nice = date && new Date(`${date}T12:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const Tick = ({ on, set, title, text, price }) => (
    <label className="tick"><input type="checkbox" checked={on} onChange={(e) => set(e.target.checked)} /><span><strong>{title}</strong> <em>{price}</em><br />{text}</span></label>
  );
  return (
    <Form action="/api/booking" button="Send booking request" extra={{ date, meditation }} check={() => (!date ? 'Choose a date first.' : '')}
      done={`Thank you. We have your request for ${nice}. We’ll reply by email to confirm the date and arrange the deposit.`}>
      <fieldset><legend>Choose a date</legend>
        <p>Fridays from 6.30pm. Saturdays and Sundays are flexible.</p>
        {cal || <div className="cal cal-wait" />}
      </fieldset>
      <fieldset><legend>Options</legend>
        {Tick({ on: meditation, set: setMeditation, title: 'Guided meditation', price: 'Free', text: '15 minutes to close the session.' })}
      </fieldset>
      <fieldset><legend>Your details</legend>
        <div className="two"><Field label="Name" name="name" autoComplete="name" /><Field label="Email" name="email" type="email" autoComplete="email" /></div>
        <div className="two"><Field label="Phone" name="phone" type="tel" required={false} autoComplete="tel" /><Field label="Venue or town" name="venue" /></div>
        <Field label="Anything we should know" name="message" rows={4} required={false} />
      </fieldset>
      <p className="total" aria-live="polite"><strong>£{deposit}</strong><span>{nice ? `to reserve ${nice}. ` : 'to reserve your date. '}We’ll reach out to you for further details.</span></p>
    </Form>
  );
}
