import { sendForm } from '../../../lib/mail';
export const POST = (r) => sendForm(r, {
  subject: (b) => `Reflection from ${b.name} (${b.rating}/5)`,
  required: ['name', 'email', 'message'],
  fields: [['name', 'Name'], ['email', 'Email'], ['event', 'Event'], ['rating', 'Rating out of 5'], ['message', 'Reflection']],
});
