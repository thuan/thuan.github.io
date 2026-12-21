# Thuan Nabuco

Personal portfolio and journal built with Astro, using the [Terrazzo](https://github.com/trivedi-vatsal/astro-terrazzo) theme.

## Development

Requires Node.js 22.23.4 or newer and pnpm.

```sh
pnpm install
pnpm dev
```

## Commands

| Command                                                                               | Purpose                               |
| ------------------------------------------------------------------------------------- | ------------------------------------- |
| `pnpm check`                                                                          | Type-check Astro pages and components |
| `pnpm test`                                                                           | Run package unit tests                |
| `pnpm exec node --test --test-name-pattern="tags are counted" tests/packages.test.ts` | Run a focused test                    |
| `pnpm build`                                                                          | Build the static site to `dist/`      |
| `pnpm preview`                                                                        | Preview the production build          |
| `pnpm format:check`                                                                   | Check formatting                      |

Blog posts live in `src/content/blog/` as Markdown or MDX. Update site details and contact links in `src/config.ts`; page content and portfolio data live under `src/data/`.

The site URL defaults to `https://thuan.github.io`. `SITE_URL` and `BASE_PATH` can override it for other deployment targets. Optional analytics uses `PUBLIC_GOOGLE_ANALYTICS_ID`.

Terrazzo is MIT-licensed; see `LICENSE` and the [upstream project](https://github.com/trivedi-vatsal/astro-terrazzo).
