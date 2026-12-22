# Coffee Academy · From seed to sip

**Product decision**

A reader should leave their first visit able to make one better cup and explain one decision. Give them two doors on the first screen. “Start learning” opens a two-minute illustrated mystery. “Make espresso” opens a brew guide without registration or prerequisites. Tapping the moka pot is a third, playful way in.

The [standalone prototype](./index.html) works from a local file, including its custom illustrations, fonts, activities and timer. Open it in a browser to try the flows. External references require a connection. The [four-page A5 sample](./seed-to-sip.pdf) tests the same lesson in print. These are design and content prototypes. The existing Next.js app, deployed routes, analytics and customer data are unchanged.

## 1. What exists and what to simplify

The app is a Next.js App Router coffee education site with TypeScript content, Tailwind, local preferences and favorites, a React Three Fiber extraction scene, Jest tests and an OpenNext Cloudflare build. There is a lot worth keeping. The missing piece is an explicit sequence between reading about a variable, testing it and remembering the result.

| Current evidence | Editorial and engineering action |
| --- | --- |
| [Homepage](../app/page.tsx) calls the first level Origin, sends Roast to an article list and links individual field notes to whole collections. [Levels](../lib/content/levels.ts) has six different topics with grinding last. | Create one ordered chapter index. Put grinding before brewing. Use stable IDs and deep links from every card. |
| The homepage shows 18 g / 300 g. [Recipes](../lib/content/recipes.ts) uses 20 g / 300 ml for V60. [Weekly brews](../lib/content/featuredBrews.ts) embeds fallbacks with further grind differences. | Both ratios can be intentional. Give each method a named version with author, amounts and units. Render the same version everywhere. Remove duplicate fallbacks. |
| Milk drinks refer to shots, but there is no standalone espresso recipe in the recipe library. | Ship a double-shot reference first. Teach weight, basket capacity, flow and taste. Build milk drinks on its ID. |
| Level one assigns caffeine levels by roast. [Glossary](../lib/content/glossary.ts) suggests a fixed tamp force and implies crema proves quality. Article and featured content generalize by country. | Exclude unsupported rankings, fixed tamp force, origin legends, automatic flavor promises and daily global cup counts. Use a named lot, date and roaster for tasting observations. |
| [Extraction model](../components/lab/extractionModel.ts) calculates sweetness and other scores from preset weights. | Retain the visual experiment. Replace scores with conditional explanations. Move quantitative extraction into a calculator requiring measured TDS. |
| [Level page](../app/levels/[levelId]/page.tsx) passes the level number into progress. | Count explicit completions. Visiting chapter eight should never complete chapters one through seven. Store page, chapter and practice separately. |
| Wizard, recommendations, explore, articles, quiz and weekly brew compete for attention. | Put method selection inside Recipes, tasting preferences in Atlas, quizzes within chapters and verified articles under related reading. Remove filler pairings and sales copy. Map existing URLs before retiring views. |

**Publishing rule**

Create a row for every imported item with its old ID, claim or step, source passage locator, units, review date, reviewer, rights, confidence, action and destination. Actions are keep, revise, merge or archive. Unreviewed rows stay in the editorial backlog. Show an observation as an observation, a recipe as an attributed method and an exercise as an Academy exercise. A link by itself does not constitute technical review.

## 2. Reader experience

| Area | What appears first | What the reader leaves with |
| --- | --- | --- |
| Learn | A question, picture and two guesses | A reveal, a kitchen task and a saved page |
| Recipes | Four illustrated brewers, time and attribution | Measured inputs, target, equipment, timer, steps, one adjustment and a printable card |
| Brew Lab | A fast espresso shot to diagnose | Adjustable burrs, water paths for four brewers and a measured extraction exercise |
| Coffee Atlas | Growing regions, local traditions and drinker surveys | A way to choose a bag, a preparation to try and context for the numbers |
| Glossary | Searchable short definitions | A direct link to see the word in use |
| My journal | Chapters completed and saved cards | A record of coffee, method, change and result |
| Sources & method | References grouped by how they are used in the guides | A route to original methods and survey context |

**On the train**

One-handed reading, no sound required. Target 60 to 120 seconds to read a chapter, separate from kitchen time. One idea per screen. Remember the last page. Keep every chapter open. Cache the selected lessons, diagrams and saved recipes for offline reading in the production app. Indicate when the offline copy was last updated. Never cache private notes in a shared response.

**At the counter**

Show amounts, water temperature where relevant, grind and target before steps. Keep the running timer visible beside the current instruction in production. Use cumulative scale targets for pours. Preserve a running timer across internal navigation and restore from timestamps after a background pause. The mock timer resets on navigation. Offer a paper card and plain-text alternative.

**After the cup**

Ask “What did you notice?” followed by “What will you change next time?” Make it possible to save an imperfect attempt. Reward a prediction, a retried brew and a comparison with a field note or stamp. Avoid streak penalties and simulated skill rankings. Completion means the lesson was read. A practical skill requires evidence of a brew.

## 3. Curriculum and proof of learning

The eight short chapters establish the route. The last column describes the practical assessment to build into production. The prototype lets readers try these exercises themselves.

| Chapter | Mystery | Practical evidence |
| --- | --- | --- |
| 01 · Meet the bean | What is inside a cherry? | Identify the seed, species, farm or region and one climate factor. |
| 02 · Processing | Can plain coffee taste fruity? | Sequence drying and fruit removal for natural, honey and washed. Compare two lots without promising a flavor. |
| 03 · The roast | Where does the toasted smell come from? | Explain browning and first crack. Compare aromas of two roast levels. |
| 04 · Grind size | Why did a shot speed up? | Demonstrate the effect of burr spacing and adjust one step with dose and yield fixed. |
| 05 · Water and ratio | Can a cup get weaker after brewing? | Dilute a split sample. Explain strength versus extraction and filter input versus espresso output. |
| 06 · Espresso | What should I measure under the cup? | Weigh the dose and yield, record time, taste and propose one change. |
| 07 · Taste training | Can a filter change texture? | Compare a press sample with a paper-filtered portion at similar temperatures. Describe aroma, acidity and body. |
| 08 · Dial it in | Did the change really help? | Repeat a blinded triangle comparison. Separate recognizing a difference from preferring it. Calculate extraction from a measured strength if available. |

**Advanced track after the pilot**

Build three practice sequences. First cover water alkalinity, hardness and a side-by-side filter test. Then cover puck preparation, channeling, profiling, maintenance and milk texture with equipment-specific manuals. Finish with repeatable sensory comparisons, sample handling for refractometry, a controlled brewing log and a peer-reviewed house recipe. Invite a producing partner to teach varieties, harvest selection, drying and storage. An expert-level path needs witnessed practice and feedback. The eight chapters alone cannot establish professional competence.

**Equipment ladder**

For a first V60, prioritize a matching paper, stable mug, scale and controlled pour. For a press, choose a good mesh and sufficient volume. For moka, check hob compatibility, size, seal and valve. For espresso, prioritize a suitable grinder, compatible basket and tamper, a stable machine and a small scale. Explain how pressurized baskets differ before suggesting upgrades. Add price, stock and model recommendations only with market, date, test notes, service availability and sponsorship disclosure.

## 4. Editorial reference decisions

- Use the [SCA survey of baristas](https://sca.coffee/sca-news/25-magazine/issue-3/defining-ever-changing-espresso-25-magazine-issue-3-zyx36) as context for the Academy starting shot. Try an 18 g basket, 18 g dry coffee, 36 g beverage, roughly 25–30 seconds, about 93°C and around 9 bar during brewing. These are adjustable starting values. Follow the equipment manual. Keep the output fixed when testing grind.
- Choose [James Hoffmann’s one-cup V60](https://www.youtube.com/watch?v=1oB1oDrDkHM) because a scale and five pours provide visible checkpoints. For a strong immersion alternative, [Blue Bottle’s French press](https://bluebottlecoffee.com/us/eng/brew-guides/french-press) gives a short method with a clear finish. For stovetop technique use [Bialetti’s method](https://www.bialetti.co.nz/blogs/making-great-coffee/how-to-make-a-stovetop-espresso) alongside the [model manual](https://www.bialetti.com/media/manual/caffettiere/MOKA_INDUCTION-manual.pdf). Preserve credit and link out to the original. No implied endorsement.
- Teach climate through [ICO growing conditions](https://www.ico.org/documents/wpboard880-r1e.pdf#page=3), processing through [Counter Culture’s guide](https://counterculturecoffee.com/blogs/counter-culture-coffee/coffee-basics-honey-processing-2) and individual examples through [Jabanto in Ethiopia](https://counterculturecoffee.com/products/jabanto-natural-sundried) and [Bijao in Colombia](https://counterculturecoffee.com/collections/coffee-archive/products/bijao). These are illustrations of particular lots. Availability changes.
- For drinking prevalence, the [Canadian 2024 adult study](https://coffeeassoc.com/wp-content/uploads/2025/02/2024-CAC-Infographic.pdf) reported 74% drank coffee yesterday. The [US fall 2025 report](https://www.ncausa.org/Newsroom/Grounds-for-celebration-Americans-remain-committed-to-coffee) reported 66% daily. Preserve those labels, sample populations and dates. Do not infer prevalence from kilos per person or rank unlike surveys.
- Have a coffee educator brew each card twice on the specified gear and check the troubleshooting steps. Record divergences, sensory uncertainty and corrections. Obtain review from local practitioners for cultural entries. Audit data annually and source links on every release. Seek permission for any external photographs, long text, video reuse or commercial collaborations.

## 5. From mockup to production

These are planning estimates for one developer with part-time editorial and illustration support. Confirm them after source review and usability testing.

| Phase | Deliverables | Exit check |
| --- | --- | --- |
| Days 1–3 · Validate | Observe five casual drinkers and three home brewers. Ask them to find an espresso recipe, explain 9 bar, choose a grind change and return to a half-read lesson. Inventory legacy URLs. | Record hesitation and unsupported claims. At least six of eight should find the shot independently within 30 seconds. Treat this as a usability gate. |
| Week 1 · Foundation | Add typed content records, source registry, review states, chapter ordering and stable slugs. Extract the illustration components and print theme. | Validation rejects orphan terms, missing sources, duplicate slugs, missing units and unresolved method references. |
| Weeks 2–3 · First complete journey | Implement home, chapter reader, grinder, espresso and V60, one log entry, deep links, local resume and saved cards. | A visitor can go from question to brew to a saved next adjustment on a phone with no account. |
| Weeks 4–5 · Expand | Complete the other chapters, atlas, glossary, equipment diagrams, press, moka, calculator, accessible print cards and offline copy. Add redirects and analytics after consent. | All internal links, legacy destinations, browser reloads and offline routes work. Reviewers sign off on the recipes. |
| Week 6 · Pilot | Release to a limited audience behind a flag. Distribute the free book sample and offer one clearly priced paid pilot. | Review first-brew and repeat-brew behavior, reader interviews, paid orders and refunds before expanding. |

### Technical handoff

1. Extend [content types](../lib/types/index.ts) with Source, Claim, Chapter, Page, MethodVersion, GearPart, Lot, Survey and BrewEntry. Reference IDs throughout. Keep weight, unit, water-in and drink-out distinct. Store expected ranges and tolerance separately from measurements. Validate that cumulative pours increase and reach the stated water mass.
2. In the App Router use server-rendered content for reading and small client components for predictions, steps, timers, filters, forms and lab controls. Serve the existing recipe and glossary URLs. Introduce /learn/[slug], /atlas and /journal. Redirect old level IDs 1 to Meet the bean, 2 to equipment, 3 to water and ratio, 4 to recipes, 5 to taste training and 6 to grinding. Keep useful articles indexed with canonical URLs. Redirect merged material to the closest equivalent. Give removed claims an editorial record.
3. Reuse [preferences and favorites](../lib/utils/preferences.ts) behind a versioned storage adapter. Migrate recipe IDs once, keep a rollback copy and support private browsing without persistence. Offer journal export and deletion before cloud sync. Notes stay local by default. The standalone file uses its own namespace and does not migrate existing user data.
4. Make the lightweight SVG view the default. Provide a textual sequence and keyboard controls for every diagram. Load the existing 3D lab on demand only if it teaches something the flat diagram cannot. Respect reduced motion and both color themes. Retain licensed local fonts with notices. Do not put a framework inside the HTML mockup when porting components.
5. Build a print renderer from the same reviewed records. Store a fixed revision per edition. Use durable QR destinations only after the real URLs exist, plus short typed URLs. Proof color, safe areas, binding, grayscale and paper stock with the printer before ordering.
6. Update [acceptance criteria](../acceptancecriteria.md) and existing Jest expectations together. Test dose and yield calculations, wrong predictions, idempotent completion, storage failures, stale timers, changing route while scrolling, safe rendering of notes and migration of favorites. Add Playwright flows for keyboard, touch, narrow phones, browser back, offline reload and print. Run lint, Jest, Playwright and the existing Cloudflare build before rollout. Keep the old home behind a rollback flag until redirects and saved-state migration are verified.

## 6. A book people might buy

Start with **a small illustrated workbook that stays useful beside the grinder**. The sample has a mystery, a cutaway reveal, a controlled comparison and a place to write. For a first 40-page edition, budget four opening pages, eight four-page chapters and four reference pages. Include a grind chart, method index, glossary and compact source notes. Print a proof at A5. Consider a lay-flat binding after testing beside a scale.

The digital version can reveal an answer and animate a mechanism. Paper can sit beside a brewer, accept pencil marks and become a personal recipe collection. Each chapter should work without a screen. Keep the playful visual language while writing for adult coffee drinkers.

## 7. Revenue experiments

All prices below are **Singapore-dollar test assumptions**. No sales, demand or conversion baseline is implied.

| Priority and placement | What someone could buy | First test |
| --- | --- | --- |
| 1 · After saving a second brew or printing a recipe | S$12 downloadable dial-in workbook with repeatable tasting sheets, side-by-side shot logs and troubleshooting cards | Give away the A5 chapter. Offer a real, small paid edition with a sample, exact contents and delivery terms. |
| 2 · End of chapter eight | S$39 illustrated physical field guide | Get two printer quotes and a bound proof. Test a transparent refundable preorder only after costs and fulfillment dates are known. |
| 3 · After a failed adjustment | S$35 small-group online espresso clinic | Run one live session. Ask participants to bring two logs. Compare preparation time, attendance and useful follow-up brews. |
| 4 · Café and roaster partners | Facilitated tasting kits and staff lesson licenses | Pilot with one café and two contrasting lots. Agree on facilitator cost and fee before scaling. |
| Later · Equipment guide | Disclosed referral links for gear actually tested | Show existing-equipment options first. Track returns and complaints. Keep editorial inclusion independent of commission. |

Keep the core lessons, methods, diagrams, sources, basic log and safety guidance free. Avoid interrupting the timer. A recurring subscription makes sense only if users return for ongoing feedback, calibration sessions or a continuing supply of genuinely new practice.

**Decision rule for a first paid test**

Invite the first 100 distinct people who complete a second brew to see the S$12 offer once. Count exposures, sample opens, paid orders, refunds and whether buyers use the sheets a week later. Choose five kept orders and three confirmed repeat uses as a provisional signal to run a second cohort. Zero or one sale calls for interviews before more production. Two to four justify a revised offer and another cohort. These are internal decision thresholds for a small pilot. They do not prove market fit. Do not show a fake checkout or collect payment for an undefined product.

For print, compute contribution per book as selling price less printing, packing, payment fees, shipping subsidy and expected returns. Divide fixed editing, illustration and setup costs by that contribution and round up. If contribution is zero or negative, reprice or change the format. Compare break-even orders with the printer minimum and actual committed orders before placing the run.

**Measurement**

Record anonymous events for lesson start, prediction, reveal, completion, recipe start, brew logged, second brew within seven days, sample opened, offer seen and purchase retained. Define activation as a new visitor saving a brew with a next adjustment. Define seven-day repeat as activated visitors logging a second brew within seven days divided by activated visitors with a full observation window. Report counts beside rates. Exclude note text and tasting details from analytics. Ask a sample of readers what they changed in a real cup. The mockup sends no analytics and accepts no money.
