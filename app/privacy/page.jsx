import Link from 'next/link';
export const metadata = { title: 'Privacy notice' };
export default function Privacy() {
  return (
    <>
      <div className="band"><h1>Privacy notice</h1><p>What we do with your details, and the choices you have.</p></div>
      <section className="wrap notice">
        <h2>How we use your details</h2>
        <p>Rudra Harmony CIC (company number 17358062) uses the details you send through this website to reply to you, arrange bookings and improve our evenings. We do this because you’ve asked us to arrange a booking, or because we have a legitimate interest in answering messages and learning from feedback.</p>
        <p>The people who run Rudra Harmony see your details, along with the companies that provide our website and email. Some of their servers are outside the UK. We never sell your details.</p>
        <h2>How long we keep them</h2>
        <p>We keep your details for as long as we need them for your enquiry, your booking or our records. If you’d like them deleted sooner, <Link href="/removal-request">send us a request</Link>. We may have to keep some booking and payment records by law.</p>
        <h2>Photos and videos</h2>
        <p>We take photos and videos at our events and share them on this website and social media. If you or your child appear in one and you’d like it taken down, <Link href="/removal-request">ask us to remove it</Link>.</p>
        <h2>Your rights</h2>
        <p>You can ask to see, correct, delete or move your details, or ask us to limit how we use them. <strong>You can object to us using them at any time.</strong> Use the <Link href="/removal-request">request page</Link> for any of these. If you’re unhappy with our answer, you can complain to the Information Commissioner’s Office at <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk</a>.</p>
        <h2>Cookies</h2>
        <p>This website doesn’t set cookies. If you choose to load the Instagram video on our <Link href="/videos">Videos page</Link>, Instagram may set its own.</p>
        <p className="form-note">Last updated 30 December 2026</p>
      </section>
    </>
  );
}
