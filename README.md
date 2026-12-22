# Landing App

A modern landing page built with Astro, React, HeroUI, and Tailwind CSS.

## Getting Started

```bash
# Clone the repository
git clone https://github.com/k4d/landing-app.git

# Navigate to the project
cd landing-app

# Install dependencies
bun install

# Start dev server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- **Astro 7** — fast content-focused framework with islands architecture
- **React 19** — interactive UI components with selective hydration
- **Redact** — lightweight React-compatible runtime for client hydration (`@tanstack/redact`)
- **HeroUI v3** — accessible, themeable UI components
- **Tailwind CSS v4** — utility-first styling
- **TypeScript** — strict mode for type safety
- **Biome** — linter and formatter
- **Playwright** — end-to-end tests for navigation, forms, and reduced motion
- **axe-core** — automated accessibility checks
- **Bun** — fast JavaScript runtime

## Tech Stack

| Tool | Purpose |
|------|---------|
| Astro | Static site generation, islands architecture |
| React | Interactive components (Header, Footer, sections) |
| Redact (`@tanstack/redact`) | Lightweight client runtime applied via Vite plugin |
| HeroUI | UI primitives (Button, Input, Form, etc.) |
| Tailwind CSS | Utility-first styling |
| Zod | Schema validation (backend, planned) |
| Biome | Linting and formatting |
| Playwright | End-to-end testing (Chromium) |
| axe-core | Accessibility auditing |
| Husky | Git hooks (`pre-commit`: lint + typecheck, `pre-push`: E2E) |

## Project Structure

```text
/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── landing/
│   │       ├── sections/      # Page sections
│   │       │   ├── Hero.tsx
│   │       │   ├── Products.tsx
│   │       │   ├── Features.tsx
│   │       │   ├── About.tsx
│   │       │   ├── Contact.tsx
│   │       │   ├── Docs.tsx
│   │       │   └── Cta.tsx
│   │       ├── Header.tsx
│   │       ├── HeaderNav.tsx  # Navigation with dropdown
│   │       ├── Footer.tsx
│   │       ├── Logo.tsx
│   │       ├── Search.tsx
│   │       ├── AuthButtons.tsx
│   │       ├── ThemeToggle.tsx
│   │       └── index.ts
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── .husky/
│   └── pre-push            # Runs E2E tests before push
├── tests/
│   └── e2e/
│       ├── helpers.ts
│       ├── home.spec.ts
│       ├── navigation.spec.ts
│       ├── contact.spec.ts
│       ├── cta.spec.ts
│       └── a11y.spec.ts
├── astro.config.mjs        # Astro config + Redact Vite plugin
├── biome.json
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Commands

| Command | Action |
|---------|--------|
| `bun install` | Install dependencies |
| `bun run dev` | Start dev server at `localhost:3000` |
| `bun run build` | Build for production |
| `bun run preview` | Preview build locally |
| `bun run format` | Format files with Biome |
| `bun run lint` | Lint files with Biome |
| `bun run typecheck` | Type-check `.astro` + `.ts` (Definition of Done) |
| `bun run test:e2e` | Build, preview, and run all Playwright E2E tests |
| `bun run test:e2e:ui` | Open Playwright UI Mode for debugging |
| `bun run test:e2e:report` | Open the HTML report from the last run |

## Testing

E2E tests live in `tests/e2e/` and run against the production build via `astro build` + `astro preview` on `http://127.0.0.1:4321`.

- Covered: home page content, `/404`, anchor navigation, Contact and CTA forms, reduced motion, and axe-core accessibility checks.
- Playwright is pinned to `1.56.0` (Chromium `1194`) for macOS 12 compatibility. If Chromium is missing, install it with `bunx playwright install chromium`.
- `color-contrast` is disabled in `tests/e2e/a11y.spec.ts` because the current palette has contrast issues; see `notes/todo.md`.
- Husky runs `lint` + `typecheck` on `pre-commit` and `test:e2e` on `pre-push`.

## Sections

| Section | ID | Description |
|---------|-----|-------------|
| Hero | `#hero` | Main headline with CTA buttons |
| Products | `#products` | 4 product cards |
| Features | `#features` | 4 feature cards |
| About | `#about` | Company info with principles |
| Contact | `#contact` | Contact form with validation |
| Docs | `#docs` | Documentation links |
| CTA | `#cta` | Email signup with waitlist |

## Hydration with Redact

Client-side React islands hydrate through [`@tanstack/redact`](https://www.npmjs.com/package/@tanstack/redact), configured in `astro.config.mjs`:

- `redact({ environments: ["client"] })` replaces the client React runtime with Redact while keeping the React API.
- `redactReactIdentifierStrategy` sets `identifierStrategy: "react"` so `useId` values match between server rendering and hydration.
- Redact does not attach React's `__reactFiber$` / `__reactProps$` keys to DOM nodes. E2E tests therefore wait for hydration by checking that `astro-island` has removed its `ssr` attribute (`waitForHydration` in `tests/e2e/helpers.ts`).

## Performance Optimizations

- **Selective hydration**: Hero uses `client:load`, sections below fold use `client:visible`
- **Smooth scroll**: `scroll-padding-top` accounts for sticky header
- **Biome formatter**: configured for Zed editor (stdin mode)

## Learn More

- [Astro Documentation](https://docs.astro.build)
- [HeroUI Documentation](https://heroui.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)
