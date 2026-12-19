# Nibras Code

Website: [https://nibrascode.com](https://nibrascode.com)

Nibras Code is a free website from Azerbaijan with in-browser tools, guides, and an Android app catalog. The site is in Azerbaijani (default), English, Turkish, Arabic, and Russian (`/`, `/en`, `/tr`, `/ar`, `/ru`).

Many tools (PDF, image, QR, ZIP, audio, and others) run in your browser, so the files are not uploaded to a server. Tools and Nibras AI are free; the tools do not require an account.

## What the site offers

- **[PDF tools](https://nibrascode.com/pdf)** — 35 tools, including merge, split, compress, rotate, protect, unlock, watermark, page numbers, crop, OCR, convert to and from Word, Excel, PowerPoint and images, sign, redact, and compare.
- **[QR](https://nibrascode.com/qr)** — generate and scan QR codes (link, text, Wi-Fi, vCard, email, phone, SMS, WhatsApp, event), customize colors and add a logo, and make EAN, UPC, and Code128 barcodes. Download as PNG, SVG, JPEG, or PDF.
- **Image** — [resize](https://nibrascode.com/image/resize), [convert](https://nibrascode.com/image/convert), and [edit](https://nibrascode.com/image/edit) (crop, rotate, flip, quality). Work stays in the browser.
- **[Video](https://nibrascode.com/video)** — trim, convert, merge, extract audio, compress, crop, resize, and mute, using ffmpeg in the browser.
- **[Audio](https://nibrascode.com/audio)** — record or load files, cut/copy/paste, normalize, and export WAV. Audio does not leave the device.
- **Other tools** — [character count](https://nibrascode.com/tools/character-count) (includes a 160-character meta-description limit), word count, [ZIP](https://nibrascode.com/zip), [vCard](https://nibrascode.com/vcard), and [Wi-Fi QR](https://nibrascode.com/wifi).
- **Guides and learning** — [guides](https://nibrascode.com/guides) (PDF, Android, Arabic), [Arabic resources](https://nibrascode.com/resources/ereb-dili), and [programming](https://nibrascode.com/programming) pages with explanations and code examples.
- **[Android apps](https://nibrascode.com/apps)** — catalog of Nibras apps, with Huawei AppGallery and (where available) Google Play links.
- **[Nibras AI](https://nibrascode.com/ai)** — a separate assistant for questions, code, and images. Text is sent to a server. A model question is limited to 40 a day; a chat stays in the browser for 24 hours.

## Apps (17)

- [Mushafuk – Quran](https://nibrascode.com/apps/mushafuk)
- [Quran Tərcümə](https://nibrascode.com/apps/nibras-tercume)
- [Nibras Arabic](https://nibrascode.com/apps/nibras-arabic)
- [Nibras Docs](https://nibrascode.com/apps/nibras-docs)
- [Nibras Plans](https://nibrascode.com/apps/nibras-plans)
- [Nibras Note](https://nibrascode.com/apps/nibras-note)
- [Nibras Nova Browser](https://nibrascode.com/apps/nibras-nova) — intro site: [nibrasnova](https://nibrascode.com/nibrasnova/)
- [Nibras Scan](https://nibrascode.com/apps/nibras-scan)
- [Nibras PDF](https://nibrascode.com/apps/nibras-pdf)
- [Nibras QR](https://nibrascode.com/apps/nibras-qr)
- [PDF Reader & Editor – Nibras](https://nibrascode.com/apps/nibras-office)
- [Majmu al-Fatawa](https://nibrascode.com/apps/majmu-al-fatawa) — intro site: [majmualfatawa](https://nibrascode.com/majmualfatawa/)
- [Nibras Terminal Linux](https://nibrascode.com/apps/nibras-terminal)
- [Nibras Media Converter](https://nibrascode.com/apps/nibras-media-converter)
- [Nibras Formulas & Calculator](https://nibrascode.com/apps/nibras-formulas)
- [Nibras Mind](https://nibrascode.com/apps/nibras-mind)
- [NibrasTube](https://nibrascode.com/NibrasTube)

All apps: [nibrascode.com/apps](https://nibrascode.com/apps) · [Google Play developer page](https://play.google.com/store/apps/dev?id=7472654955642618926) · [YouTube](https://www.youtube.com/@NibrasCode) · [GitHub](https://github.com/nibrascode)

## Tech stack

- TypeScript, React, TanStack Start and TanStack Router
- Vite, Nitro (Vercel)
- Tailwind CSS
- Locales: `az` (default, no URL prefix), `en`, `tr`, `ar`, `ru`

## Development

Do **not** use `npm run build` for a local or preview compile. That script also runs `db:migrate`. Use the Vite build below, and run the SEO guard separately.

```bash
npm install

# dev server
npm run dev
# same as: node scripts/with-app-env.mjs vite dev

# production build (no database migrate)
node scripts/with-app-env.mjs vite build

# SEO guard (sitemap / growth check)
node scripts/seo-guard.mjs
# or: npm run check:seo

# preview the production build, then sample live pages
npx vite preview
node scripts/seo-guard.mjs --url http://localhost:4173

# i18n keys in all 5 languages
npm run check:i18n
```

## SEO guard (template pages)

In Dec 2026 about 3 500 near-identical Arabic verb pages (generated from the Nibras Arabic app data) made Google
stop showing the whole site; they were removed and now answer `410 Gone` (`server/middleware/gone.ts`).
To keep that from happening again, `npm run build` runs `scripts/seo-guard.mjs`:

- **Forbidden patterns** (`scripts/seo-guard.baseline.json` → `forbidden`) must never be in `public/sitemap.xml`.
- **Growth limit:** a route pattern (first path segment, locale removed) may not grow by more than 200 sitemap URLs
  against the baseline, and a new pattern may not start with more than 200. Smaller jumps (>50) print a warning.
  If the growth is real, hand-written content, check it and run `node scripts/seo-guard.mjs --update-baseline`.
- **Thin / near-duplicate check:** `node scripts/seo-guard.mjs --url http://localhost:4173` (after `vite preview`) samples
  pages of every pattern with more than 50 URLs and fails if the median main text is under 600 characters or the
  pages share more than 60% of their text. Run it before adding any generated page family.

Rule of thumb: never put pages generated from a dataset into the sitemap unless each page has its own
substantial text, and add them in small batches.

## Contact

nibrascode@gmail.com
