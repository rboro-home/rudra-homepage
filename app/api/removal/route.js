import { sendForm } from '../../../lib/mail';
export const POST = (r) => sendForm(r, {
  subject: (b) => `REMOVAL REQUEST: ${b.type || 'Request'} from ${b.name}`,
  required: ['name', 'email', 'message'],
  fields: [['type', 'Request'], ['name', 'Name'], ['email', 'Email'], ['link', 'Where it appears'], ['message', 'Details']],
});
