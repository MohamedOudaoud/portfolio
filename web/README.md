# web — portfolio site

Next.js (App Router) + TypeScript + Tailwind CSS. See the [root README](../README.md) for the project overview.

## Scripts

| Command             | What it does                                          |
| ------------------- | ----------------------------------------------------- |
| `pnpm dev`          | Start the dev server on http://localhost:3000         |
| `pnpm build`        | Production build                                      |
| `pnpm test`         | Run the Vitest suite once                             |
| `pnpm test:watch`   | Run the tests in watch mode                           |
| `pnpm lint`         | ESLint                                                |
| `pnpm typecheck`    | Generate route types, then `tsc --noEmit`             |
| `pnpm format`       | Format everything with Prettier                       |
| `pnpm format:check` | Check formatting (used in CI)                         |
| `pnpm check`        | Everything CI runs: lint, types, format, tests, build |
