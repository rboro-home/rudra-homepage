import BookingForm from '../../components/BookingForm';
import { programme } from '../../lib/content';
export const metadata = { title: 'Book us' };
export default function Booking() {
  return (
    <>
      <div className="band"><h1>Book us</h1><p>A £101 deposit reserves your date. Send a request, and we’ll confirm the details and full pricing with you before you pay.</p></div>
      <section className="wrap split">
        <BookingForm />
        <aside><img src="/media/wokingham.webp" alt="Three musicians singing with guitar and djembe" /><h2>The usual programme</h2>
          <ul>{programme.map((p) => <li key={p.title}><strong>{p.mins} min</strong> {p.title}<br /><small>{p.tag}</small></li>)}</ul></aside>
      </section>
    </>
  );
}
