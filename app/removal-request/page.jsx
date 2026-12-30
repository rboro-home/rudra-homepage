import Form, { Field } from '../../components/Form';
export const metadata = { title: 'Ask us to remove something' };
export default function Removal() {
  return (
    <>
      <div className="band"><h1>Ask us to remove something</h1><p>Use this page if you’d like a photo or video taken down, or your personal details deleted or changed.</p></div>
      <section className="wrap split">
        <Form action="/api/removal" button="Send request" done="Your request is sent. We’ll reply by email.">
          <label>What would you like us to do?
            <select name="type" defaultValue="Remove a photo">
              <option>Remove a photo</option><option>Remove a video</option><option>Delete my details</option><option>Show me or correct my details</option><option>Something else about my details</option>
            </select>
          </label>
          <div className="two"><Field label="Name" name="name" autoComplete="name" /><Field label="Email" name="email" type="email" autoComplete="email" /></div>
          <Field label="Link or page where it appears" name="link" required={false} placeholder="For example, the Gallery page or an Instagram link" />
          <Field label="Tell us which one, or which details" name="message" rows={5} />
        </Form>
        <aside><h2>Helping us find it</h2><ul><li>For a photo or video, say which event it’s from and where you are in the picture.</li><li>If you’re asking for a child, tell us you’re their parent or guardian.</li><li>For your details, use the email address you first wrote to us from.</li></ul></aside>
      </section>
    </>
  );
}
