# Rudra Harmony CIC website (rudraharmony.com)

Next.js site, hosted on Vercel.

- **Add an event:** edit `lib/content.js`, `events` list. Events move from "Coming up" to "Recent evenings" by themselves once the date passes.
- **Change prices, programme, questions, videos:** also in `lib/content.js`.
- **Pictures and clips:** `public/media` and `public/video`.
- **Email settings (Vercel > Settings > Environment Variables):** `NOTIFY_EMAIL_USER`, `NOTIFY_EMAIL_PASS`, `NOTIFY_EMAIL_TO`. Optional: `SMTP_HOST` and `SMTP_PORT` if the mail provider isn't recognised from the address.

Run locally: `npm install`, then `npm run dev`.
