import { sendForm } from '../../../lib/mail';
export const POST = (r) => sendForm(r, {
  subject: (b) => `Website message from ${b.name}`,
  required: ['name', 'email', 'message'],
  fields: [['name', 'Name'], ['email', 'Email'], ['message', 'Message']],
});
