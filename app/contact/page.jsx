import Link from 'next/link';
import Form, { Field } from '../../components/Form';
import { links } from '../../lib/content';
export const metadata = { title: 'Contact' };
export default function Contact() {
  return (
    <>
      <div className="band"><h1>Contact</h1><p>Send us a message and we’ll get back to you as soon as we can.</p></div>
      <section className="wrap split">
        <Form action="/api/contact" button="Send message" done="Your message is sent. Thank you, we’ll reply by email.">
          <Field label="Name" name="name" autoComplete="name" /><Field label="Email" name="email" type="email" autoComplete="email" /><Field label="Message" name="message" rows={7} />
        </Form>
        <aside><img src="/media/duo.webp" alt="Two of the musicians mid-song" /><h2>Find us online</h2><ul><li><a href={links.instagram}>Instagram</a></li><li><a href={links.facebook}>Facebook group</a></li></ul><p className="ask-remove">Want a photo, a video or your details removed? <Link href="/removal-request">Send a request</Link>.</p></aside>
      </section>
    </>
  );
}
