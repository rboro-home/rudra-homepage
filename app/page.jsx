import Link from 'next/link';
import ChantPlayer from '../components/ChantPlayer';
import { aims, events, offerings, questions } from '../lib/content';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Bringing communities together through music</h1>
          <p>Rudra Harmony is a community interest company. We run friendly evenings of live music and group singing that support wellbeing and connection.</p>
          <div className="actions"><Link className="pill" href="/events">See our events</Link><Link className="outline" href="/about">About us</Link></div>
        </div>
        <img className="hero-photo" src="/media/group.webp" alt="A hall full of people of all ages waving at the end of an evening" />
        <img className="hero-circle one" src="/media/wokingham.webp" alt="" />
        <img className="hero-circle two" src="/media/dance.webp" alt="" />
      </section>

      <section className="open" aria-label="Who can come">
        <div><b>All ages</b><p>Children, parents and grandparents</p></div>
        <div><b>All faiths</b><p>And people of none</p></div>
        <div><b>All levels</b><p>No singing experience needed</p></div>
      </section>

      <section className="aims">
        <h2>How we help communities</h2>
        <div className="cards">{aims.map(([t, x]) => <article key={t}><h3>{t}</h3><p>{x}</p></article>)}</div>
      </section>

      <section className="join">
        <img src="/media/band.webp" alt="Three musicians playing keys, guitar and djembe" loading="lazy" />
        <div>
          <h2>You are not alone. Come sing with us.</h2>
          <p>There is no stage to be nervous about and no pressure to perform. Sing, clap, dance, or just sit and listen.</p>
          <Link className="pill" href="/events">See our events</Link>
        </div>
      </section>

      <section className="join calm">
        <div>
          <h2>Time to be still</h2>
          <p>Sessions can close with a short guided meditation. Close your eyes, breathe, and rest for a moment with everyone else in the room.</p>
          <Link className="outline dark" href="/booking">Book a session</Link>
        </div>
        <img src="/media/still.webp" alt="People sitting together with their eyes closed, meditating at our Milton Keynes evening" loading="lazy" />
      </section>

      <section className="offer">
        <h2>What we offer</h2>
        <div className="quad">
          {offerings.map(([name, line, text]) => <div key={name}><h3>{name}</h3><p className="quad-line">{line}</p><p>{text}</p></div>)}
        </div>
      </section>

      <ChantPlayer />

      <section className="work">
        <div>
          <h2>Work with us</h2>
          <p className="lead">We’d like to hear from councils, schools, charities, care homes, faith groups and community centres.</p>
          <p>Tell us about the people you support and the space you have, and we’ll suggest a session that fits.</p>
          <div className="actions"><Link className="pill" href="/contact">Contact us</Link><Link className="outline" href="/booking">Book a session</Link></div>
        </div>
      </section>

      <section className="recently">
        <h2>Where we’ve been</h2>
        <div className="past">{events.slice(0, 3).map((e) => <article key={e.place}><img src={e.image} alt={e.alt} loading="lazy" /><h3>{e.place}</h3><p>{e.title}</p></article>)}</div>
      </section>

      <section className="ask">
        <h2>Common questions</h2>
        <div>{questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
    </>
  );
}
