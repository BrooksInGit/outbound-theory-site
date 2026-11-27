# Outbound Theory

Production-ready landing page for [outboundtheory.io](https://outboundtheory.io), built with Next.js 16, React 19, Tailwind CSS 4, and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Connect the booking link

Copy `.env.example` to `.env.local`, then set the live Cal.com, Calendly, HubSpot, or other scheduling URL:

```bash
NEXT_PUBLIC_BOOKING_URL=https://cal.com/your-live-link
CONTACT_EMAIL=hello@outboundtheory.io        # optional, shown as an email fallback
NEXT_PUBLIC_LINKEDIN_URL=https://linkedin.com/in/...  # optional, shown in the founder section
```

Every primary CTA reads **Book a fit call** and uses this one setting: header, hero, after each section, niche cards, pilot, founder, FAQ, contact, footer, and the sticky mobile bar.

Until the booking URL is set, those buttons scroll to `#contact`, which offers the 4-question fit check at `/pilot` (and the email address, if `CONTACT_EMAIL` is set) instead of a dead end.

The dedicated campaign page is at `/pilot`. Its four-question fit check runs in the browser without sending or storing answers. A favorable or review-needed result offers the configured booking link. If booking is pending, set `PILOT_CONTACT_EMAIL` to a monitored inbox to let visitors open a prefilled email draft. With neither setting, visitors receive an on-page recommendation only.

## Founder section

Edit the `founder` object near the top of `app/page.tsx`. To add a photo, save a square image as `public/founder.jpg` and set `photo: "/founder.jpg"`. Until then a monogram shows.

## Version history

This folder is a git repository. Each change is its own commit, so you can undo one without losing the others:

```bash
git log --oneline            # see the history
git revert <commit-id>       # undo one change, keep the rest
git reset --hard <commit-id> # go back to that exact version (discards later changes)
```

To push it to GitHub: create an empty repository, then `git remote add origin <url>` and `git push -u origin main`.

## Production check

```bash
npm run lint
npm run build
npm run start
```

## Deploy

### Vercel (simplest for Next.js)

1. Push this folder to a GitHub repository.
2. Import the repository at Vercel and leave the detected Next.js settings unchanged.
3. Add `NEXT_PUBLIC_BOOKING_URL` in the Vercel project’s environment variables.
4. Deploy, then add `outboundtheory.io` and `www.outboundtheory.io` in **Project → Settings → Domains**.
5. Vercel will show the exact DNS records to add at the domain registrar. Add only those records; registrar access is not required to prepare or deploy the project.

### Other Next.js hosting

Use Node.js 20.9 or newer. The standard commands are `npm run build` and `npm run start`. Add the same booking environment variable in the host’s settings, then point the domain using the host’s DNS instructions.

## Before launch

- Replace the booking placeholder with a real scheduling URL.
- Confirm the scope language reflects the services you will actually offer.
- Add legal/privacy pages if you later add analytics, cookies, or a contact form.
- Add verified case studies only when real results and client permission are available.

No testimonials, client logos, performance statistics, or guarantees are included in this version.
