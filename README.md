This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Guided brewing and release checks

The active website is the Next.js app. See the [illustrated field guide implementation plan](docs/field-guide-plan.md) for the page structure, editorial decisions and acceptance criteria. The earlier standalone design in `concept/` is a historical prototype, outside the production routes.

Use Node 24. Run `npm ci`, then `npx playwright install --with-deps chromium firefox webkit` on a fresh runner. Run `npm run dev` for development. The main guided experience is at `/recipes/glass-pour-over`. Set `SITE_URL` to the production HTTPS origin before building to emit canonical recipe links and the sitemap. Without a configured origin, the sitemap is empty and no canonical domain is assumed. Keep analytics credentials out of automated tests.

### Adding a method

1. Add a typed recipe in [brew-guides.ts](lib/content/brew-guides.ts). Preserve the slug when editing a published recipe. State the dry dose, water input or espresso output, temperature, yield and timing. Keep adjustments conditional on the observed brew.
2. Add a short action for each step in [stages.ts](lib/content/stages.ts). Check how each step looks in [Illustration.tsx](components/brew/Illustration.tsx). Add an instrument drawing when the method needs one. Add regional picks only when they have a credible local connection. Keep numeric adjustments in the recipe record.
3. Confirm the quantities with a test brew and record the method reference below. Use original wording and artwork. Do not use a creator's likeness, audio recording or brand logo. Keep personal names and endorsements out of guide titles and copy.
4. Run the [release skill](.agents/skills/coffee-release/SKILL.md). CI runs the same `npm run verify` workflow on pushes, pull requests and manual dispatch. A repository administrator can require the check before merge. The workflow does not deploy.

Recipe details are statically generated. Search, filters and pagination run on the server with six cards per result page. The small wizard and weekly picks get selected records only. Keep the recipe registry out of client imports. Total build work and server search still grow with catalog size. Benchmark those separately before moving to an indexed store. Keep first-screen imagery sized and loaded promptly. Use lazy loading and reserve dimensions for later images. The forest is original artwork. All five sound layers are synthesized locally on request and are disposed when the guide unmounts. The region hint uses time zone and locale in the browser. It is a suggestion, with no GPS or IP lookup. The eight regional menus are editorial picks, not survey rankings.

### Headless Linux audio

Firefox needs an audio output to run the sound mixer. On a headless Ubuntu runner, install `pulseaudio` and `pulseaudio-utils` after installing the Playwright dependencies. Start PulseAudio as the test user and select a virtual output as shown in [the verification workflow](.github/workflows/verify.yml). The virtual output discards sound after the browser processes it. The tests still require real playback, a nonzero signal and cleanup on navigation.

### Release evidence

The command audits dependencies (high and critical block), lints, runs Jest, builds the Cloudflare package, type-checks and exercises the production Next.js standalone server on loopback port 3107. The browser projects cover Chromium, Firefox, WebKit and two mobile emulations. The Chromium inventory traverses recipe steps, levels and articles. Automated accessibility checks use axe. The desktop Chromium performance checks measure the home page, Lab, Glossary, course index, first chapter, Field Notes index, catalogue and every recipe after loading. The limits are under 245 KiB of encoded JavaScript, 450 KiB of encoded resources, 2.5 seconds for largest contentful paint and 0.1 for layout shift. Browser cache reuse and local networking affect these laboratory figures.

Inspect `artifacts/metrics.json`, `playwright-report/index.html` and the silent tour at `artifacts/coffee.gif` (440 × 300, at most 512 KiB). A failed test prevents GIF generation. A passing run does not replace checking real devices, assistive technology, audio by ear or production traffic. The CI artifact retention period is seven days. Recheck the dependency overrides when the test and build tools update their own versions.

### Method references

- The [glass pour-over guide](https://counterculturecoffee.com/pages/quick-easy-chemex) informs the 45 g dose, cumulative pours and one-step-at-a-time interaction.
- The [specialty barista survey](https://sca.coffee/sca-news/25-magazine/issue-3/defining-ever-changing-espresso-25-magazine-issue-3-zyx36) informs the double espresso starting settings.
- [Singapore's National Heritage Board](https://www.roots.gov.sg/stories-landing/stories/hawker-culture) describes cloth-filter brewing. [Vietnam Tourism](https://vietnam.travel/things-to-do/taste-vietnam-story-behind-its-beloved-coffee-culture/) describes the phin and iced milk coffee. The quantities for these two drinks are Academy home adaptations.
