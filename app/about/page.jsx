import Link from 'next/link';
import { aims } from '../../lib/content';
export const metadata = { title: 'About us' };
export default function About() {
  return (
    <>
      <div className="band"><h1>About us</h1><p>Rudra Harmony CIC brings people together and supports wellbeing through live music and group singing.</p></div>
      <section className="wrap prose">
        <div>
          <h2>What we do</h2>
          <p>We hold music evenings in halls and community venues, and bring sessions to groups who invite us. People sing together, led by live guitar, djembe and keys.</p>
          <h2>Our purpose</h2>
          <ul>{aims.map(([t, x]) => <li key={t}><strong>{t}.</strong> {x}</li>)}</ul>
          <h2>Our tradition</h2>
          <p>Our songs come from Indian devotional traditions: bhajans, Sanskrit chants and Sufi poetry. We share them with respect, as music that anyone can enjoy. You don’t need to hold any belief to take part.</p>
          <h2>What a community interest company is</h2>
          <p>A community interest company, or CIC, is a type of limited company that exists to benefit the community. It is overseen by the Regulator of Community Interest Companies, and its assets are locked to its community purpose.</p>
          <div className="actions"><Link className="pill" href="/contact">Contact us</Link><Link className="outline dark" href="/events">See our events</Link></div>
        </div>
        <img src="/media/kent.webp" alt="A smiling crowd of all ages waving at the Kent evening" />
      </section>
    </>
  );
}
