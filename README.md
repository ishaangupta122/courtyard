# The Courtyard by RSG

Website for The Courtyard by RSG, a hotel in Patiala, Punjab. It presents the rooms, event halls, dining, gallery and contact details, and takes enquiries by email. Online booking is not part of it yet.

Built with Next.js, React, TypeScript and Tailwind CSS. Text and photo paths are in `src/content/site.ts`, and photos are in `public/`.

## Setup

Needs Node.js 22.18 or later.

```bash
npm install
```

```bash
npm run dev
```

The site runs at http://localhost:3000.

### Enquiry email

The form sends enquiries through [Resend](https://resend.com). Add these to `.env.local`, and to the host's settings when live. Never share the key.

```
RESEND_API_KEY=your key
ENQUIRY_TO=who receives enquiries (default: the hotel's address)
ENQUIRY_FROM=Website <enquiries@your-verified-domain> (default: Resend's test sender)
```

With the test sender, `ENQUIRY_TO` must be the email of your Resend account.

### Commands

| Command | What it does |
|---|---|
| `npm run build` | Builds for production |
| `npm start` | Serves the production build |
| `npm test` | Runs the tests |
| `npm run lint` | Checks the code |
