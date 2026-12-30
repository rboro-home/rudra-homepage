import { films, reels } from '../../lib/content';
export const metadata = { title: 'Videos' };
export default function Videos() {
  return (
    <>
      <div className="band"><h1>Videos</h1><p>Clips from our evenings, and full chants to sing along with.</p></div>
      <section className="wrap">
        <div className="reels">{reels.map(([f, t, d]) => (
          <figure key={f}><video src={`/video/${f}.mp4`} poster={`/media/poster-${f}.webp`} controls playsInline preload="none" aria-label={t} /><figcaption><h2>{t}</h2><p>{d}</p></figcaption></figure>
        ))}</div>
        <h2 className="recent">Full chants</h2>
        <div className="films">{films.map(([t, src]) => (
          <figure key={src}><iframe src={src} title={t} loading="lazy" allow="fullscreen; picture-in-picture" allowFullScreen /><figcaption>{t}</figcaption></figure>
        ))}</div>
      </section>
    </>
  );
}
