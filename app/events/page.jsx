import Link from 'next/link';
import { events, links } from '../../lib/content';
export const metadata = { title: 'Events' };
export const revalidate = 3600;

const show = (d) => new Date(`${d}T12:00Z`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

export default function Events() {
  const today = new Date().toISOString().slice(0, 10);
  const next = events.filter((e) => e.date && e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const past = events.filter((e) => !next.includes(e));
  return (
    <>
      <div className="band"><h1>Events</h1><p>Immersive evenings of mantra, meditation, sacred music and heartfelt community connection.</p></div>
      <section className="wrap">
        {next.length ? next.map((e) => (
          <article className="next" key={e.title + e.date}>
            <img src={e.image} alt={e.alt} />
            <div><h2>{e.title}</h2><p className="lead">{show(e.date)}{e.time && `, ${e.time}`}</p><p>{e.address || e.place}</p>{e.note && <p>{e.note}</p>}
              {e.tickets && <ul>{e.tickets.map(([l, p]) => <li key={l}>{l}: {p}</li>)}</ul>}
              {e.link && <a className="pill" href={e.link}>Get tickets</a>}</div>
          </article>
        )) : (
          <div className="none"><h2>The next evening is being planned</h2><p>Follow us on Instagram to hear about new dates. You can also ask us to come to you.</p>
            <div className="actions"><a className="pill" href={links.instagram}>Follow on Instagram</a><Link className="outline dark" href="/booking">Book us</Link></div></div>
        )}
        <h2 className="recent">Recent evenings</h2>
        <div className="past">{past.map((e) => (
          <article key={e.place}><img src={e.image} alt={e.alt} loading="lazy" /><h3>{e.title}</h3><p>{e.place}{e.date && <><br />{show(e.date)}</>}</p></article>
        ))}</div>
      </section>
    </>
  );
}
