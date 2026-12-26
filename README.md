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
- `public/assets/images/nift-logo.webp` - supplied Nift rabbit artwork.
- `public/assets/images/nift-studio-logo.webp` - transparent NIFT STUDIO lockup used in the header and footer.
- `public/favicon.png` - supplied Nift Studio favicon artwork (do not modify).
- `public/favicon.ico` - multi-size ICO generated from `favicon.png`.
- `public/apple-touch-icon.png` - 180 px touch icon generated from `favicon.png`.
- `public/CNAME` - publication domain.

The site has no frontend frameworks, no third-party dependencies, no external fonts,
no analytics and no JavaScript.

## Branding

- The supplied `public/favicon.png` is the official favicon artwork. Keep it unchanged.
- The header and footer use the supplied Nift rabbit artwork with `NIFT STUDIO` set
  in the same bold sans-serif font and size to the right.
- There should be no em dashes in website copy. Use ordinary hyphens or restructure.
- Links with arrows use a non-breaking space inside a `.arrow` span or an inline-flex
  button, so the arrow stays with the final word without causing mobile overflow.

## Configuring the business email address

There is intentionally no contact form and no published business email address yet.
The contact page uses an explicit development placeholder until the address is provisioned.

When the approved address is ready:

1. Open `templates/partials/contact-address.html`.
2. Replace the development placeholder paragraph with the approved address:

   ```html
   <p><a href="mailto:APPROVED_ADDRESS">APPROVED_ADDRESS</a></p>
   ```

3. Update the email configuration comment above it.
4. Keep the visible address and `mailto:` target identical.
5. Do not use a personal email address.
6. Run `nift build --all` and check the contact page.

The placeholder also appears on the contact page only, so the change is contained to
one partial.

## Publication

The source project is published from the `stage` branch. The generated website in
`public/` is published separately from its own `main` branch and served by GitHub
Pages at `studio.nift.dev`. Do not publish changes without review and approval.
