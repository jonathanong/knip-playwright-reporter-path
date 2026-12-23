# Knip: Playwright reporter path from another workspace is unlisted

```sh
pnpm install
pnpm knip
```

Knip reports `playwright-ctrf-json-reporter` as unlisted in `playwright.config.ts`. The path is
resolved in `e2e/reporter.ts`, and `e2e/package.json` lists the package.
