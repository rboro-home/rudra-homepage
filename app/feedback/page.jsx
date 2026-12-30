import Form, { Field } from '../../components/Form';
export const metadata = { title: 'Share your reflection' };
export default function Feedback() {
  return (
    <>
      <div className="band"><h1>Share your reflection</h1><p>Thank you for being part of the gathering. Your words help shape future evenings with more care, depth and beauty.</p></div>
      <section className="wrap split">
        <Form action="/api/feedback" button="Share reflection" done="Thank you. Your reflection has been sent.">
          <div className="two"><Field label="Name" name="name" autoComplete="name" /><Field label="Email" name="email" type="email" autoComplete="email" /></div>
          <Field label="Event or location" name="event" required={false} />
          <label>Rating<select name="rating" defaultValue="5"><option value="5">5, excellent</option><option value="4">4, very good</option><option value="3">3, good</option><option value="2">2, okay</option><option value="1">1, needs improvement</option></select></label>
          <Field label="What touched your heart most?" name="message" rows={7} />
        </Form>
        <aside><img src="/media/kent.webp" alt="A smiling crowd waving at the Kent evening" /></aside>
      </section>
    </>
  );
}
