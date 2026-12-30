import { sendForm } from '../../../lib/mail';
export const POST = (r) => sendForm(r, {
  subject: (b) => `Booking request for ${b.date} from ${b.name}`,
  required: ['name', 'email', 'date', 'venue'],
  fields: [['date', 'Date'], ['name', 'Name'], ['email', 'Email'], ['phone', 'Phone'], ['venue', 'Venue or town'], ['meditation', 'Guided meditation'], ['message', 'Notes']],
});
