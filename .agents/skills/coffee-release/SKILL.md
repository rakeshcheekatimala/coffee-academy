---
name: coffee-release
description: Verify Coffee Academy features before shipping. Run the full production regression, security, accessibility, SEO and performance checks and produce a compact GIF of tested journeys.
---

# Coffee Academy release review

Run at the repository root. Review the changed user journeys and existing tests before implementation. Update e2e coverage with each feature, including its failure or empty state. Include a representative verified frame in the tour for new journeys. Keep assertions independent of screenshots.

1. Use Node 24, `npm ci` and `npx playwright install --with-deps chromium firefox webkit` on a fresh runner. Use synthetic data and no production analytics credentials.
2. Run `npm run verify`. The release script runs dependency audit, lint, unit tests, production build, type checking, Playwright and GIF creation. It must fail on an unsuccessful stage. Fix the cause and rerun the entire command. Avoid skipping browsers, accepting retries as success, raising budgets or changing snapshots to conceal a regression.
3. Inspect `artifacts/coffee.gif` for visual jumps, clipping and legibility. Inspect `artifacts/metrics.json` for route costs. The GIF is a sample of successful actions. Use the test results to assess coverage. Verify new routes appear in the inventory, and add non-recipe routes to the audit when needed.
4. Check keyboard order, focus after dialogs, 200% zoom, reduced motion, actual audio comfort and tap targets on a phone. Review network requests, data retention, output escaping, source rights and visible recipe claims. Confirm a slow connection still shows instructions without audio or 3D. Treat synthetic timings as lab measurements. Check field performance after deployment when available.
5. Report commands, counts, budgets, evidence paths, untested areas and failures. A failed or incomplete check blocks release sign-off. Never deploy, publish media or send evidence externally on the strength of this skill alone.
