import { sendForm } from '../../../lib/mail';
export const POST = (r) => sendForm(r, {
  subject: (b) => `Booking request for ${b.date} from ${b.name}`,
  required: ['name', 'email', 'date', 'venue'],
  fields: [['date', 'Date'], ['name', 'Name'], ['email', 'Email'], ['phone', 'Phone'], ['venue', 'Venue or town'], ['homa', 'Tryambakam Homa'], ['meditation', 'Guided meditation'], ['abhishek', 'Rudra Abhishek (+£199)'], ['message', 'Notes']],
});
