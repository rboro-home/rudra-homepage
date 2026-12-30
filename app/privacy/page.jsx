import Link from 'next/link';
export const metadata = { title: 'Privacy notice', robots: { index: false } };
// DRAFT. Every <mark> needs checking or filling in before this page goes live.
export default function Privacy() {
  return (
    <>
      <div className="band"><h1>Privacy notice</h1><p>What we do with your personal information, and the choices you have.</p></div>
      <section className="wrap notice">
        <p className="draft"><strong>Draft for checking.</strong> Highlighted parts need confirming or filling in before this is published.</p>

        <h2>Who we are</h2>
        <p>Rudra Harmony CIC is responsible for the information you give us. We are a community interest company registered in England and Wales, company number 17358062. Our registered office is <mark>[registered office address]</mark>.</p>
        <p>For anything about your information, email <mark>[email address]</mark> or use our <Link href="/contact">contact form</Link>. <mark>[Name or role]</mark> looks after these requests.</p>

        <h2>What we collect, and why</h2>
        <div className="scroll"><table>
          <thead><tr><th>When you</th><th>We collect</th><th>We use it to</th><th>Our legal reason</th></tr></thead>
          <tbody>
            <tr><td>Send a message</td><td>Name, email, your message</td><td>Reply to you</td><td>Legitimate interests: answering people who contact us</td></tr>
            <tr><td>Ask to book us</td><td>Name, email, phone if you give it, date, venue or town, notes</td><td>Arrange the session and the deposit</td><td>Contract: steps you ask us to take before booking, and then the booking itself</td></tr>
            <tr><td>Share feedback</td><td>Name, email, event, rating, comments</td><td>Improve our evenings</td><td>Legitimate interests: learning what works</td></tr>
            <tr><td>Come to an event</td><td><mark>Photos and video of the evening</mark></td><td><mark>Show our work on this website and social media</mark></td><td><mark>Legitimate interests, or consent where someone is the main subject</mark></td></tr>
          </tbody>
        </table></div>
        <p>You don’t have to give us any of this, but we can’t reply or arrange a booking without your name and email. Please don’t include health or other sensitive details in the forms.</p>
        <p>We won’t publish your feedback with your name unless you say we can. We don’t sell your information or use it for automated decisions. <mark>We don’t add you to a mailing list unless you ask.</mark></p>

        <h2>Photos and video</h2>
        <p><mark>We tell people when we are filming. If you would rather not appear, tell one of us on the night. If you or your child are in a picture you’d like taken down, contact us and we will remove it from this website and our own social media pages.</mark></p>

        <h2>Who can see it</h2>
        <ul>
          <li><mark>The directors and volunteers who run Rudra Harmony</mark>, when they need it to help you.</li>
          <li>Vercel, which hosts this website and passes the forms to us.</li>
          <li>Our email provider, <mark>[Gmail, Outlook or other]</mark>, which receives and stores the messages.</li>
          <li><mark>Our payment provider, if you pay a deposit by card. We never see your full card number.</mark></li>
          <li>The authorities, if the law requires it.</li>
        </ul>

        <h2>Information sent outside the UK</h2>
        <p>Vercel is based in the United States, so your message passes through servers there. <mark>This is protected by the UK-approved data transfer terms in our contract with Vercel.</mark></p>

        <h2>How long we keep it</h2>
        <ul>
          <li>Messages: <mark>12 months after our last reply</mark>.</li>
          <li>Bookings and payments: <mark>6 years after the end of the financial year, for our accounts</mark>.</li>
          <li>Feedback: <mark>2 years</mark>.</li>
        </ul>
        <p>After that we delete it.</p>

        <h2>Your rights</h2>
        <p><strong>You can object at any time</strong> to us using your information where our legal reason is legitimate interests.</p>
        <p>You can also ask us to give you a copy of your information, correct it, delete it, limit how we use it, or pass it to someone else. If we rely on your consent, you can withdraw it. It’s free, and we will reply within one month.</p>

        <h2>Cookies</h2>
        <p>This website doesn’t set cookies or track you. The testimonial video on our <Link href="/videos">Videos page</Link> comes from Instagram. It loads only if you press the button, and Instagram may then set its own cookies.</p>

        <h2>If you’re unhappy</h2>
        <p>Please tell us first, so that we can put it right. You can also complain to the Information Commissioner’s Office at <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk/make-a-complaint</a>.</p>
        <p>Last updated: <mark>[date published]</mark></p>
      </section>
    </>
  );
}
