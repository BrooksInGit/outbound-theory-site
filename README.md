# Outbound Theory

Production-ready landing page for [outboundtheory.io](https://outboundtheory.io), built with Next.js 16, React 19, Tailwind CSS 4, and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Booking

All booking buttons default to [James’s 30-minute Calendly event](https://calendly.com/james-outboundtheory/30min). The calendar loads only when a visitor opens the popup. The popup includes a direct link, and the buttons work as regular links without JavaScript. Fit-check answers stay in the browser.

Optional overrides in `.env.local` or the hosting environment:

```bash
NEXT_PUBLIC_BOOKING_URL=https://calendly.com/james-outboundtheory/30min
CONTACT_EMAIL=hello@outboundtheory.io        # optional, shown as an email fallback
NEXT_PUBLIC_LINKEDIN_URL=https://linkedin.com/in/...  # optional, shown in the founder section
```

Calendly URLs open in the popup. Other scheduling providers open directly. An explicitly empty `NEXT_PUBLIC_BOOKING_URL=` disables scheduling and sends homepage booking buttons to `#contact`. Rebuild after changing this setting.

The dedicated campaign page is at `/pilot`. Its seven-question fit check runs in the browser without sending or storing answers. A favorable or review-needed result offers the configured booking link. If booking is pending, set `PILOT_CONTACT_EMAIL` to a monitored inbox to let visitors open a prefilled email draft. With neither setting, visitors receive an on-page recommendation only.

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
3. Check for an existing `NEXT_PUBLIC_BOOKING_URL` override and remove it to use the default Calendly event.
4. Deploy, then add `outboundtheory.io` and `www.outboundtheory.io` in **Project → Settings → Domains**.
5. Vercel will show the exact DNS records to add at the domain registrar. Add only those records; registrar access is not required to prepare or deploy the project.

### Other Next.js hosting

Use Node.js 20.9 or newer. The standard commands are `npm run build` and `npm run start`. Point the domain using the host’s DNS instructions.

## Before launch

- Confirm the booking popup and direct link show the intended event.
- Confirm the scope language reflects the services you will actually offer.
- Add legal/privacy pages if you later add analytics, cookies, or a contact form.
- Add verified case studies only when real results and client permission are available.

No testimonials, client logos, performance statistics, or guarantees are included in this version.
