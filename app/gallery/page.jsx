import { pictures } from '../../lib/content';
export const metadata = { title: 'Gallery' };
export default function Gallery() {
  return (
    <>
      <div className="band"><h1>Gallery</h1><p>People, music and moments from our evenings.</p></div>
      <section className="wrap"><div className="wall">{pictures.map(([f, c]) => (
        <figure key={f}><img src={`/media/${f}.webp`} alt={c} loading="lazy" /><figcaption>{c}</figcaption></figure>
      ))}</div></section>
    </>
  );
}
