# RH Tech website

Next.js 16 (App Router), TypeScript and Tailwind CSS 4. Every page is generated in advance. Only the contact form uses the server.

## Before you launch

1. **WhatsApp number.** The site uses `+92 315 8278337` in `src/lib/site.ts`.
2. **Contact form key.** Add `RESEND_API_KEY` (see below).
3. **Site address.** Set `NEXT_PUBLIC_SITE_URL` to your real domain, then build again.
4. **Read the service pages.** They describe how you work, what is included and what you promise. Change anything that is not true for you in `src/lib/services.ts`.

## Run it on your computer

You need Node.js 20.9 or newer.

```bash
npm install
copy .env.example .env.local     # Windows. On Mac or Linux: cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

To test the finished version: `npm run build`, then `npm start`.

## Contact form

Messages are sent through [Resend](https://resend.com).

1. Create an account **using rhtech374@gmail.com**. Until you verify a domain, Resend only delivers to the address that owns the account.
2. Create an API key and put it in `RESEND_API_KEY`.
3. Send yourself a test message from the contact page.
4. Later, verify your domain in Resend and set `CONTACT_FROM`, for example `RH Tech website <website@your-domain.com>`. This helps messages stay out of spam.

| Variable | Needed | What it does |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | Sends the form |
| `NEXT_PUBLIC_SITE_URL` | Yes | Correct links in search results, sitemap and social previews |
| `CONTACT_TO` | No | Sends enquiries somewhere other than rhtech374@gmail.com |
| `CONTACT_FROM` | No | Your own sender address after verifying a domain |

Spam protection: a hidden field, a minimum time before sending, a limit on links, and 5 messages per visitor every 10 minutes. The limit is kept in memory, so on hosts that run several copies of the site it applies to each copy separately.

## Put it online

**Vercel (simplest)**

1. Put the project in a GitHub repository.
2. In Vercel choose Add New, then Project, and pick the repository. No settings need changing.
3. Add the variables above under Environment Variables, then deploy.
4. Add your domain under Domains and deploy again.

Vercel's free Hobby plan is for personal, non-commercial use. A company site needs a paid plan or another host.

**Your own server or cPanel with Node.js**

```bash
npm ci
npm run build
npm start          # uses port 3000, or: npm start -- -p 4000
```

On cPanel use Setup Node.js App. Ordinary static hosting (uploading HTML files only) will not run the contact form.

## Change things

| What | Where |
| --- | --- |
| Email, WhatsApp, location, map | `src/lib/site.ts` |
| Services: text, steps, questions | `src/lib/services.ts` |
| Projects | `src/lib/projects.ts` |
| Colours, corner radius, button styles | `src/app/globals.css` (top of the file) |
| Homepage | `src/app/page.tsx` |
| Logo and hero picture | `src/assets/` (keep the file names) |

**Add a screenshot to a project.** Save a 1374 × 859 (or larger, same shape) JPG in `src/assets/projects/`, import it at the top of `src/lib/projects.ts` and add `image: yourImport` to the project. Until then the project shows a designed cover.

**Bring back VitalEdge.** Its site showed "Account Suspended" on 25 December 2026, so it is hidden. Remove `published: false` from it in `src/lib/projects.ts` when it is online again.

## Fonts

Zalando Sans Expanded and Atkinson Hyperlegible Next, both under the SIL Open Font License. The licences are in `src/assets/fonts/`.
