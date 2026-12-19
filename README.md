# Mohamed Oudaoud: portfolio

Bilingual (English / French) portfolio of a software engineering student at ENSA Agadir:
**full-stack engineer, Spring Boot & React, AI-curious.**

It is written for two readers: a recruiter who should understand who I am and what I am looking for in ten seconds, and an engineer who wants to see how the site itself is built. This repository is part of the portfolio, so the code, tests and commit history are meant to be read.

<p>
  <img src="docs/screenshots/home-light.png" alt="Home page in English, light theme: a Majorelle blue hero with the name, the headline and two buttons, View projects and Download CV" width="100%">
</p>
<p>
  <img src="docs/screenshots/home-dark-fr.png" alt="Home page in French, dark theme" width="68%">
  <img src="docs/screenshots/home-mobile-dark.png" alt="Home page on a phone, dark theme" width="29%">
</p>

## Features

- **Two languages, one URL each**: English at `/`, French at `/fr`. No redirect based on the browser language, so a shared link always opens in the language it was shared in. The language switcher keeps the current page.
- **Projects as MDX case studies**: one file per project and language, with frontmatter validated by zod at build time. A missing translation or a typo in a field fails the build and names the file.
- **Light and dark themes**, both designed, with every text and background pair checked against WCAG AA.
- **Contact form** built on a Server Action: the same schema validates in the browser and on the server, with a honeypot, a rate limit and delivery through Resend. It still works with JavaScript disabled.
- **Localized CV downloads**, Open Graph cards generated per page and language, hreflang, a sitemap and JSON-LD.
- **Motion that stays out of the way**: an interactive dot grid in the hero (canvas, paused off-screen), scroll reveals and page transitions with React's `<ViewTransition>`. All of it respects `prefers-reduced-motion`.
- **Fast and accessible**: every page is prerendered. Lighthouse desktop scores 95–100 on performance and 100 on accessibility, best practices and SEO. axe-core reports 0 violations in both themes, on desktop and mobile.

## Stack

| Area      | Choice                                                                                       |
| --------- | -------------------------------------------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Cache Components, partial prerendering), React 19, TypeScript strict |
| Styling   | Tailwind CSS 4 with semantic design tokens, next-themes                                      |
| i18n      | next-intl (typed messages)                                                                   |
| Content   | MDX (next-mdx-remote), gray-matter, zod, Shiki for code blocks                               |
| Motion    | Motion (lazy-loaded features), canvas 2D, View Transitions                                   |
| Backend   | Server Actions, Resend REST API                                                              |
| Quality   | ESLint, Prettier, Vitest + Testing Library, GitHub Actions                                   |
| Hosting   | Vercel, Vercel Analytics                                                                     |

## Architecture

```
.
├─ .github/workflows/ci.yml    lint → typecheck → format → test → build
├─ docs/screenshots/           images used in this README
├─ api/                        v2: "Ask my portfolio" assistant (not started)
└─ web/                        the site
   ├─ content/projects/<slug>/{en,fr}.mdx   case studies (see content/README.md)
   ├─ messages/{en,fr}.json   UI strings; en.json types the keys
   ├─ public/cv/              CV PDFs per language
   ├─ test/                   tests that span the app (message parity)
   └─ src/
      ├─ app/[locale]/        routes: home, case studies, localized 404, OG images
      ├─ components/
      │  ├─ sections/         home page sections (server components)
      │  ├─ layout/           header, navigation, language switcher, footer
      │  ├─ motion/           hero grid, scroll reveals, page transitions
      │  ├─ mdx/              MDX rendering of case studies
      │  └─ ui/               primitives: Button, Section, Badge, Card, TextField…
      ├─ content/             typed bilingual data: profile, experience, skills…
      ├─ i18n/                next-intl routing and request config
      └─ lib/                 project loader, contact form, SEO, dates, site config
```

A few decisions behind it:

- **Server Components by default.** Client code is limited to small islands: theme toggle, mobile menu, language switcher, contact form, hero canvas. The zod validator only loads when the visitor starts using the form.
- **Content is data, checked by the compiler.** Bilingual data is typed as `Record<Locale, …>`, so a missing French entry is a type error, and project frontmatter is a strict zod schema.
- **One source of truth for URLs.** Canonical links, hreflang, the sitemap and Open Graph URLs all come from `src/lib/seo.ts`.

## Run it locally

Requirements: Node.js 24 (see `.nvmrc`) and pnpm.

```bash
cd web
pnpm install
cp .env.example .env.local   # optional: only the contact form needs it
pnpm dev                     # http://localhost:3000
```

Without the Resend variables the site works normally, and the contact form tells visitors to email directly.

| Command          | What it does                                              |
| ---------------- | --------------------------------------------------------- |
| `pnpm dev`       | Dev server                                                |
| `pnpm build`     | Production build                                          |
| `pnpm test`      | Run the tests once (`pnpm test:watch` to keep watching)   |
| `pnpm lint`      | ESLint                                                    |
| `pnpm typecheck` | Generate route types, then `tsc --noEmit`                 |
| `pnpm format`    | Prettier, with Tailwind class sorting                     |
| `pnpm check`     | Everything CI runs: lint, types, formatting, tests, build |

## Tests

Vitest, with Testing Library for components. The tests cover the parts that can break silently:

- **Project content**: the frontmatter schema (valid and invalid cases), sorting by `order` then date, featured projects, previous/next links, and the build errors for a missing language, bad frontmatter or a bad folder name. These run on temporary fixtures and also on the site's real content.
- **Contact form**: validation and its error keys, the Server Action (honeypot, rate limit, locale fallback, mapping of delivery errors), and the sliding-window rate limiter.
- **i18n**: English and French messages have the same keys and the same placeholders. The language switcher maps every path to its counterpart in the other language.
- **SEO and dates**: localized URLs, canonical and hreflang alternates, localized date formatting.

## Add a project

Create `web/content/projects/<slug>/en.mdx` and `fr.mdx`. The frontmatter fields and the suggested sections are described in [`web/content/README.md`](web/content/README.md). The project gets its page, its social card and its sitemap entry on the next build.

## Roadmap

- **v1**: the static site in this repository. Deployment to Vercel and real content are next.
- **v2: "Ask my portfolio"**, an AI assistant that answers recruiters' questions about my projects and experience. Planned stack: Spring Boot, Spring AI and Claude, with retrieval (RAG) on Postgres + pgvector, packaged with Docker and hosted on Azure. It will live in `api/`.
