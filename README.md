# Kent Villafuerte, personal portfolio

React + TypeScript + CSS, built with Vite.

## Run it

From the enclosing `kent-villafuerte-portfolio` folder, install the app
dependencies once with `npm --prefix portfolio install`. The root-level npm
scripts forward to the app in `portfolio/`, so `npm run dev` works there.
Alternatively, run the commands below from `portfolio/` itself.

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check and build to dist/
npm run preview   # preview the production build
```

`npm run build:static` is a fallback that bundles with esbuild only (no Vite).

## Replace the placeholders

All content lives in `src/data/`. You should not need to touch the components.
Each section renders its entries from a data array, so removing one entry only
removes that item without changing the layout or other sections.

| What | Where |
| --- | --- |
| Email, profile photo, CV path, social links | `src/data/profile.ts` |
| Your photo | put it in `public/images/`, set `avatar` in `profile.ts` |
| Your CV | overwrite `public/cv/Kent-Dominic-Villafuerte-CV.pdf` |
| Tech stack | `src/data/techStack.ts` |
| Experiences (add real work here later) | `src/data/experiences.ts` |
| Education | `src/data/education.ts` |
| Project links and thumbnails | `src/data/projects.ts` |
| Certificates | `src/data/certificates.ts` |
| Journal posts | `src/data/journal.ts` |

Buttons whose link is empty show as dashed and unavailable instead of linking
nowhere. Fill in the URL and they become normal links.

Opening a page or clicking a section link adds a fresh random `ref` query value
to the URL. Section links keep their hash so they still scroll to the right
content; the `ref` value is only for a unique-looking URL and is not analytics.

## Structure

```
src/
  components/   one file per section, plus shared Button, Reveal, Section...
  data/         all editable content
  hooks/        useInView (fade-in), useActiveSection (nav highlight)
  styles/       global.css (tokens at the top)
```

Colors, width and spacing are CSS variables at the top of `src/styles/global.css`.
