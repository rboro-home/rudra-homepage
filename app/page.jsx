import Link from 'next/link';
import HeroVideo from '../components/HeroVideo';
import ChantPlayer from '../components/ChantPlayer';
import { offerings, programme, questions } from '../lib/content';

const Panel = ({ href, img, alt, title, button, pos }) => (
  <section className="panel">
    <img src={`/media/${img}.webp`} alt={alt} loading="lazy" style={{ objectPosition: pos }} />
    <div><h2>{title}</h2><Link className="outline" href={href}>{button}</Link></div>
  </section>
);

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroVideo />
        <div className="hero-text">
          <h1>You are not alone. Come&nbsp;sing with us.</h1>
          <p>Evenings of chanting, kirtan and devotional song. Everyone is welcome, of any faith or none.</p>
          <div className="actions"><Link className="pill" href="/booking">Book us</Link><Link className="outline" href="/events">See events</Link></div>
        </div>
      </section>

      <ChantPlayer />

      <section className="about">
        <div className="about-text">
          <h2>Finding harmony together</h2>
          <p className="lead">Rudra Harmony is a UK-registered community interest company, supporting wellbeing and bringing communities together through music.</p>
          <p>Our music is rooted in Indian devotional traditions and open to all. We share Vedic chanting and devotional singing, guided by voice, rhythm and everyone in the room. As chants are repeated together, individual voices dissolve into a shared resonance, creating unity, grounding and deep presence.</p>
          <p>These are not performances to observe. They are rituals to enter, held with reverence and respect for tradition.</p>
        </div>
        <div className="circles">
          <img src="/media/duo.webp" alt="Two of the musicians singing with guitar and djembe" />
          <img src="/media/dance.webp" alt="People dancing in a circle in front of the stage" />
        </div>
      </section>

      <section className="offer">
        <h2>What we offer</h2>
        <div className="quad">
          {offerings.map(([name, line, text]) => <div key={name}><h3>{name}</h3><p className="quad-line">{line}</p><p>{text}</p></div>)}
        </div>
      </section>

      <Panel href="/events" img="group" alt="A hall full of people waving with the band" title="Strangers at six, family by eight" button="See events" pos="50% 30%" />
      <Panel href="/videos" img="band" alt="Keys, guitar and djembe on stage" title="Hear the room sing" button="Watch videos" pos="50% 40%" />

      <section className="evening">
        <h2>How an evening flows</h2>
        <ol>
          {programme.map((p) => (
            <li key={p.title} style={{ '--m': p.mins }}>
              <p className="mins"><b>{p.mins}</b> min</p>
              <h3>{p.title}</h3><p>{p.text}</p><p className="tag">{p.tag}</p>
            </li>
          ))}
        </ol>
        <p className="evening-more">You can also ask for a Rudra Abhishek, a traditional offering to Lord Shiva that takes about an hour. <Link href="/booking">Plan your evening</Link></p>
      </section>

      <section className="sound">
        <img src="/media/dawn.webp" alt="Artwork: dawn over a waterfall, with Shiva’s face in the clouds" loading="lazy" />
        <div>
          <h2>Sound is a living force</h2>
          <p className="lead">In the Vedic tradition, Sanskrit mantras are ancient vibrational formulas. Through precise tone, rhythm and repetition, they are said to align breath, awareness and devotion.</p>
          <p>We draw on those mantras and on bhajans, songs for the divine. You don’t need to know the words. They go up on the screen, and the room carries you.</p>
        </div>
      </section>

      <section className="ask">
        <h2>Before you come</h2>
        <div>{questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <Panel href="/booking" img="wokingham" alt="Three musicians singing at Wokingham Hindu Sangha" title="Bring Rudra to your home, temple or hall" button="Book us" pos="50% 60%" />
    </>
  );
}
