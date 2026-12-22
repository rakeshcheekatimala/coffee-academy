# Coffee Academy · The illustrated field guide

## The promise

A visitor with a kettle can make a cup now. A visitor on a train can learn one idea, try it later and return to the next chapter. Each page should answer a question and put the next useful action within reach.

## Implementation sequence

| Step | Visitor experience | Implementation and acceptance criteria |
| --- | --- | --- |
| 1. Establish the visual language | A cream page, pine ink, warm highlights, a forest window and illustrations of real coffee tools. | Share theme tokens, navigation, footer, focus states and book typography. Use the same brewer drawing for the home page, recipes, weekly pairing and Lab. Keep diagrams readable in both color themes. |
| 2. Edit the home page | Choose a guided pour, browse three recipes or follow a question about beans, taste or extraction. | Remove duplicate curriculum links, the manifesto and the second closing pitch. Keep the primary action one click from the brew player. Preserve the original public addresses. |
| 3. Teach through practice | Learn opens the chapter list. Start learning opens the first chapter. Open a question, read a short explanation and try one kitchen exercise. | Render six chapters statically. Keep chapter numbers stable. Save only explicitly completed chapter IDs for progress on this device. Continue with the first incomplete chapter. If storage is blocked, show a message and leave the whole course accessible. |
| 4. Make the Lab tangible | Change grind, water temperature or ratio. Watch the illustration and taste feedback. Open advanced controls for bloom, pour speed and time. | Use an SVG pour-over with an adjustable bed of grounds. Keep the model usable without WebGL. Show a simulated result, a sensory cue and a next experiment. Reset returns the controls to the original settings. |
| 5. Make reference material useful | Search for a term, open an example and go directly to the related lesson, Lab or recipe. Find longer articles under Field notes. | Use the same search and category controls for both indexes. Prioritize a matching term over mentions in definitions. Give zero results a clear recovery action. Keep full article text out of the search bundle. |
| 6. Connect the smaller tools | Use the taste quiz for flavor and the finder for a home setup. Browse a café menu, compare example roast profiles or try a weekly pairing. | Keep these destinations in the footer. Give the quiz a real recipe for each combination of answers. Remove the repeated result headline, claims of perfect matches and the long explanation of weekly curation. |
| 7. Verify the experience | A reader can use the guide on a small screen, in dark mode, by keyboard and with reduced motion. | Run the project release workflow on the production build. Review the recorded journey, network measurements, layout checks and accessibility findings. Keep the deployment decision separate. |

## Editorial decisions

**Country suggestions belong in Brew.** A time zone or locale can point to a place the visitor has never lived. The home page asks what the person wants to do. An optional section below the recipe list offers eight regional menus with a country selector and Worldwide setting. The browser supplies the hint locally. Treat the pairings as editorial ideas. Do not present them as popularity data.

**Keep experiments honest.** The Lab uses a teaching model. The simulated extraction percentage and flavor bars cannot measure a real drink. Encourage one small change, followed by a taste test. The 15 g experiment and the two-serving recipe have different doses. Opening a recipe starts its own instructions.

**Keep two routes into learning.** A chapter is a short lesson with an action. A field note is a longer reference. The six chapters cover fruit and processing, gear, extraction, brewing methods, tasting and grind adjustment. Move deep dives into the reading shelf. Avoid precise consumption figures, equipment rankings and universal taste claims without evidence.

## Maintenance and verification

- Keep original art in the shared field and brewing components. Reserve its space, avoid background video and keep audio opt-in. Avoid embedding large media or the entire recipe registry in interactive pages.
- Add a chapter only with a question, answer, practice task and working destination. Give it a stable number. Add a glossary example and an applicable practice link when introducing a technical term.
- For growth, track the bytes of both indexes. Switch to server-side search and bounded pagination if the summaries grow beyond the existing route budgets. The recipe catalog already returns six results at a time.
- Run `npm run verify` on Node 24. Require dependency audit, lint, unit tests, production build, type checks, Playwright journeys, automated accessibility checks and a verified GIF under 512 KiB. The measured pages must stay below 245 KiB of JavaScript, 450 KiB total, 2.5 seconds for largest contentful paint and 0.1 layout shift.
- Before publishing, review the desktop and mobile tour, listen on a phone, test with a screen reader, and check the production origin and sitemap. After deployment, compare real-user performance with the local measurements. Repeat the saved before-tour sequence at the same viewport for a useful comparison.
