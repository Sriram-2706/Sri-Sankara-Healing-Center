# Sri Sankara Natural Healing Center

Static English and Tamil clinic website using Astro, TypeScript, plain CSS and vanilla JavaScript. The appointment form opens a WhatsApp enquiry with the selected details.

## Run locally

Use Node.js 22 LTS or later and npm.

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Edit the site

- `src/config/clinic.ts` holds contact details, hours, image paths and practitioner credentials. Confirm Saturday evening availability and the certificate wording and designation before activating verified credentials.
- `src/content/en.ts` and `src/content/ta.ts` hold bilingual site copy and general safety language. Add the clinic's reviewed English and Tamil treatment descriptions, expected session details, precautions and any general patient safety additions in `src/content/treatments.ts` and the applicable locale files.
- `src/pages` defines the routes and machine-readable endpoints. Shared components, layout and CSS live in `src/components`, `src/layouts` and `src/styles`.
- Place the existing logo in `public/images/branding/`, clinic images in `public/images/clinic/`, the practitioner portrait in `public/images/practitioner/` and treatment photos in `public/images/treatments/`. Set root-relative paths such as `/images/branding/clinic-logo.webp` in the corresponding configuration. Use original or authorised assets.

## Deploy after review

On Cloudflare Pages or another static host, set the build command to `npm run build` and publish `dist`. Set `SITE_URL` to the verified public HTTPS origin before building to populate canonical URLs, language alternates and the sitemap. Without a configured origin, the sitemap is empty and robots.txt requests that crawlers stay out. Review the bilingual content and replace the asset placeholders before publishing.

The enquiry form validates dates against Chennai time. Native date pickers can still display Sundays, which are rejected in the form.
