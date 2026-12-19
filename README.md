# Muhammad Ali Khokhar · Portfolio

The portfolio site of an AI/ML engineer: who I am, client work as case studies (anonymous), open
demos such as [Sourcely](https://muhammad-ali-khokhar.github.io/work/sourcely/), services and how to get in touch.

- **Static** Next.js 16 export: fast, cheap and hosted anywhere (GitHub Pages or the nginx image here).
- **One design language** with every project: light by default with a dark toggle, teal accent, Geist,
  purposeful motion (a scanned page that fills in fields, cards that follow the pointer, a moving
  process track). All motion stops for visitors who turn it off; content never depends on JavaScript.
- **Quality gates:** ESLint, TypeScript, Prettier, Vitest unit and component tests, Playwright
  browser tests (navigation, theme, phone layout, no-JavaScript, reduced motion), axe accessibility
  checks on every page in both themes, security headers, and Lighthouse budgets (≥ 90) in CI.

## Run it

```bash
npm ci
npm run dev                       # http://localhost:3200

# or the production build
npm run build && npm run serve    # http://127.0.0.1:3200 with the production headers
docker compose up --build         # nginx, non-root: http://localhost:8080
```

Requirements: Node.js 26 (see `.nvmrc`), or Docker.

## Checks

```bash
npm run lint && npm run typecheck && npm run format:check
npm test                                              # unit + component tests
npx playwright install chromium && npm run test:e2e   # builds, then browser + accessibility tests
```

## Configuration

Build-time values (all optional):

| Variable                        | What it does                                                           |
| ------------------------------- | ---------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`          | The public address, for canonical links, the sitemap and sharing cards |
| `NEXT_PUBLIC_BASE_PATH`         | A sub-path, e.g. `/portfolio-site` for a GitHub Pages project site     |
| `NEXT_PUBLIC_SOURCELY_URL`      | Sourcely's live demo; its "Open the demo" button appears when set      |
| `NEXT_PUBLIC_SOURCELY_CODE_URL` | Sourcely's repository; its "Code" button appears when set              |

The text of the site lives in `src/content/site.ts`.

## Deploy

`.github/workflows/deploy.yml` publishes to GitHub Pages on every push to `main` once Pages is
enabled with "GitHub Actions" as the source. Repository variables `SOURCELY_URL` and
`SOURCELY_CODE_URL` fill in the demo links. GitHub Pages cannot send HTTP headers, so the page also
carries its content security policy in a `<meta>` tag; the nginx image sends the full set.

## Licence

Code: MIT. Content (text, photo, CV, videos): all rights reserved. See [LICENSE](LICENSE).
