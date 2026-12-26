# Itamar Mizrahi — Portfolio

Personal site: work, background, recent posts and contact. Live at [mrande7son.com](https://www.mrande7son.com).

Current role, headline copy and social links live in `app/site.ts`; career
history lives in `lib/career.ts`. Change a job there and it updates the hero,
the experience list, the footer, the OG cards and the JSON-LD at once. The
three work cards are in `app/page.tsx` and the bio paragraphs are in
`app/about/page.tsx`.

## Stack

| Concern    | Choice                                              |
| ---------- | --------------------------------------------------- |
| Framework  | Next.js 14 (App Router, React Server Components)     |
| Styling    | Tailwind CSS v4 + a CSS custom-property design system |
| Fonts      | Geist Sans & Geist Mono                             |
| Analytics  | Vercel Web Analytics & Speed Insights               |
| Hosting    | Vercel                                              |

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm test           # typecheck + node:test unit tests
npm run typecheck  # types only
```

## Architecture notes

### One source of truth per concern

| File                       | Owns                                               |
| -------------------------- | -------------------------------------------------- |
| `app/site.ts`              | Name, role, tagline, social URLs, hero highlights   |
| `lib/career.ts`            | Roles, education, expertise, recognition — used by the about page |
| `lib/writing.ts`           | LinkedIn posts featured on the home page            |
| `lib/projects.ts`          | Open-source projects                                |
| `app/global.css`           | Design tokens, semantic classes, prose styles       |
| `app/sitemap.ts`           | `baseUrl`, exported and reused by robots/metadata |

### Theming

Dark mode is driven by a `data-theme` attribute on `<html>`:

1. A small inline script in `app/layout.tsx` runs **before first paint**,
   resolving `localStorage` → `prefers-color-scheme` and setting the attribute.
   That is what prevents a flash of the wrong theme.
2. `app/global.css` redefines the token set under `[data-theme='dark']`.
3. `@custom-variant dark (&:where([data-theme='dark'], …))` re-points Tailwind's
   `dark:` variant at the same attribute, so utilities and the in-page toggle
   can never disagree. (Tailwind v4's default is `prefers-color-scheme`, which
   ignores an explicit user choice.)

Prefer the semantic helpers — `.surface`, `.muted`, `.chip`, `.btn` — over
hard-coded `neutral-*` / `dark:neutral-*` pairs when adding UI. They read from
the tokens, so both themes stay correct by construction.

### Icons & Open Graph

Icons are generated at request time by `app/icon.tsx` and `app/apple-icon.tsx`
— there are no static favicon files to keep in sync. Social cards come from
`/og?title=…&subtitle=…`; build the URL with the `ogImageUrl()` helper in
`app/og-url.ts`.

## Testing

Unit tests are plain `node:test` files compiled by `tsc` first, covering
the subscribe API, project data and server rendering of the components.

## Possible next steps

- Upgrade to Next.js 15/16 (needs the async `params` migration in
  `app/blog/[slug]/page.tsx`).
- Add a Google Search Console verification token to `app/layout.tsx` metadata.
- Set `RESEND_API_KEY` and `CONTACT_EMAIL` (the inbox that receives messages) in the Vercel project so `/api/subscribe` can deliver
  contact messages.

## License

© 2026 Itamar Mizrahi. All rights reserved.
