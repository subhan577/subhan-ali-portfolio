# Email Outreach & Management Portfolio

A responsive, editorial-style static portfolio built for professionals specializing in **B2B cold email outreach**, **deliverability**, **executive inbox management**, and **lifecycle email operations**.

No build tools or frameworks are required — open `index.html` directly in any browser or deploy the folder to Netlify, Vercel, or GitHub Pages.

## Files

- `index.html` — Page structure, hero, services, case study grid, copy sample showcase, stack, process, about, and contact form.
- `styles.css` — Refined editorial design system (warm alabaster, deep ink charcoal, forest emerald accent, responsive layout).
- `script.js` — Single-source configuration (`PORTFOLIO_CONFIG`), case studies (`CASE_STUDIES`), copy templates (`EMAIL_TEMPLATES`), modal viewer, filters, copy-to-clipboard actions, and form handling.

## Quick Customization

1. **Personal details** — Open `script.js` and edit `PORTFOLIO_CONFIG` (your name, email, LinkedIn URL/label, location, and availability).
2. **Monogram initials** — Update the `JE` text in `.brand-mark` and `.avatar-monogram` inside `index.html`.
3. **Hero metrics & case studies** — Replace the sample numbers in `index.html` (`.snapshot-card` and `.metrics-strip`) and update the `CASE_STUDIES` array in `script.js` with your real client results.
4. **Email copy samples** — Edit `EMAIL_TEMPLATES` in `script.js` to showcase your own outreach sequences and triage replies.
5. **Testimonials & bio** — Update the About section inside `index.html` with your own background and client quotes.
6. **Live contact form (optional)** — Create a free endpoint on [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) and paste the URL into `PORTFOLIO_CONFIG.formEndpoint` in `script.js`.
