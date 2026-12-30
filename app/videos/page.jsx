import Link from 'next/link';
import ReelEmbed from '../../components/ReelEmbed';
import { links, reels, testimonialReel, testimonials } from '../../lib/content';
export const metadata = { title: 'Videos' };
export default function Videos() {
  return (
    <>
      <div className="band"><h1>Videos</h1><p>Music from our evenings, to watch and sing along with.</p></div>
      <section className="wrap">
        <figure className="lead-film">
          <video src="/video/vasudevaya.mp4" poster="/media/poster-vasudevaya.webp" controls playsInline preload="none" aria-label="Vasudevaya" />
          <figcaption><h2>Vasudevaya</h2><p>Two voices, a guitar and a djembe. Hum along at home.</p></figcaption>
        </figure>
        <div className="reels">{reels.map(([f, t, d]) => (
          <figure key={f}><video src={`/video/${f}.mp4`} poster={`/media/poster-${f}.webp`} controls playsInline preload="none" aria-label={t} /><figcaption><h2>{t}</h2><p>{d}</p></figcaption></figure>
        ))}</div>
        <section className="said" aria-labelledby="said">
          <h2 id="said">What people say</h2>
          <p>People who have come to our evenings share their experiences.</p>
          <div className="said-row">
            <div>
              <ReelEmbed url={testimonialReel} />
              <a href={testimonialReel}>Watch on Instagram</a>
            </div>
            <div className="quotes">{testimonials.map((q) => <blockquote key={q}>“{q}”</blockquote>)}</div>
          </div>
        </section>
        <div className="actions"><a className="pill" href={links.instagram}>More on Instagram</a></div>
        <p className="ask-remove">In a video and want it taken down? <Link href="/removal-request">Ask us to remove it</Link>.</p>
      </section>
    </>
  );
}
