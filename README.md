# Nift Studio

Source for the Nift Studio website at `studio.nift.dev`.

## Local development

```sh
nift build --all
nift serve --port 4173
```

Open <http://127.0.0.1:4173/>. Generated pages are written to `public/`.
Ordinary assets, including CSS, logos and favicons, live directly in `public/`.

Incremental builds:

```sh
nift build
nift status
```

## Structure

- `templates/template.html` - shared document shell.
- `templates/head.html` - titles, descriptions, canonical URLs, styles and favicons.
- `templates/partials/` - header, footer, call to action and contact address.
- `content/` - page content for `/`, `services/`, `research/`, `about/` and `contact/`.
- `.nift/tracked.json` - tracked pages and titles.
- `public/assets/css/style.css` - the complete site stylesheet.
- `public/assets/js/site.js` - small progressive enhancement for the contact page.
- `public/assets/images/nift-logo.webp` - supplied Nift rabbit artwork.
- `public/assets/images/nift-studio-logo.webp` - transparent NIFT STUDIO lockup used in the header and footer.
- `public/favicon.png` - supplied Nift Studio favicon artwork (do not modify).
- `public/favicon.ico` - multi-size ICO generated from `favicon.png`.
- `public/apple-touch-icon.png` - 180 px touch icon generated from `favicon.png`.
- `public/CNAME` - publication domain.

The site has no frontend frameworks, no third-party dependencies, no external fonts,
no analytics and no tracking. All core content and contact links work without
JavaScript. `public/assets/js/site.js` progressively enhances the contact page by
preparing a ready-to-send email from the enquiry form. If JavaScript is unavailable,
the email link and the form's `mailto:` action continue to work.

## Branding

- The supplied `public/favicon.png` is the official favicon artwork. Keep it unchanged.
- The header and footer use the supplied Nift rabbit artwork with `NIFT STUDIO` set
  in the same bold sans-serif font and size to the right.
- There should be no em dashes in website copy. Use ordinary hyphens or restructure.
- Links with arrows use a non-breaking space inside a `.arrow` span or an inline-flex
  button, so the arrow stays with the final word without causing mobile overflow.

## Contact page and enquiry mechanism

The approved business address is `studio@nift.dev`. It is kept in
`templates/partials/contact-address.html` for the contact page and repeated in the
footer and contact copy. Keep visible addresses and `mailto:` targets identical.
Do not use a personal email address.

The contact page offers three immediate routes: email, the enquiry form and a
request for a free 30-minute introductory call. The form fields are name, email,
organisation, existing website, topic and message, with only name, email and message
required. There are no mailing list sign-ups, budget fields or account registration.

### How the enquiry form works

The site is static and is published to GitHub Pages, so there is no server-side
endpoint. The form is intentionally dependency-free and privacy-preserving:

1. The browser validates required fields and input types.
2. `site.js` builds a `mailto:studio@nift.dev` link containing the subject, sender
   details and message.
3. The visitor's own email app opens with the message ready to review and send.

Nothing is stored by the website, no enquiry data passes through a third-party
service and no credentials are required. The trade-off is that server-side
validation, server-enforced rate limiting and server-side spam protection are not
present in this static implementation. Those controls would require a form backend
or serverless endpoint.

### Adding a server-side handler later

If server-side validation, rate limiting and spam protection are required, obtain
approval before adding any external service, account, credentials or DNS change.
A minimal handler would need an approved provider or endpoint, a verified sending
domain and a privacy note. When approved:

1. Update the form `action` and `method` to the approved endpoint and remove the
   `mailto:` action.
2. Update `public/assets/js/site.js` to submit by `fetch` and show the returned
   success or failure state, keeping the existing status region accessible.
3. Enforce required fields, length limits, spam checks and rate limiting on the
   server, and never silently subscribe enquirers to a mailing list.
4. Re-test validation, error recovery, delivery, privacy and accessibility.

Calendar booking is not integrated. The introductory call link opens an email to
`studio@nift.dev` with an introductory-call subject; do not replace it with a
non-functional booking button or add a paid booking service without approval.

## Publication

The source project is published from the `stage` branch. The generated website in
`public/` is published separately from its own `main` branch and served by GitHub
Pages at `studio.nift.dev`. Do not publish changes without review and approval.

The stylesheet and script links include a `?v=` query string to avoid stale GitHub
Pages assets. Bump the version in `templates/head.html` or `templates/template.html`
whenever `public/assets/css/style.css` or `public/assets/js/site.js` changes.
