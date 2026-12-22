import { test, expect } from '@playwright/test';
import { recipes } from '../lib/content/recipes';
test.use({ timezoneId: 'Asia/Singapore' });

test('country override, discovery and search', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByLabel('Choose country')).toHaveCount(0);
  await page.getByRole('link', { name: 'All recipes →' }).click();
  await page.getByText('Explore recipes by country').click();
  const country = page.getByLabel('Choose country');
  await expect(country).toHaveValue('SG');
  await expect(
    page
      .getByRole('region', { name: 'Regional suggestions' })
      .getByRole('link', { name: /Kopi at home/ }),
  ).toBeVisible();
  await country.selectOption('IT');
  await page.reload();
  if (!(await country.isVisible())) await page.locator('.places summary').click();
  await expect(country).toHaveValue('IT');
  await expect(page.locator('.places a').first()).toHaveAttribute('href', '/recipes/espresso');
  await expect(page.locator('.brew-shelf a')).toHaveCount(6);
  await page.getByText('Next page →').click();
  await expect(page.getByText(/Page 2 of/)).toBeVisible();
  await page.getByRole('link', { name: 'Cold', exact: true }).click();
  await expect(page.locator('.brew-shelf a')).toHaveCount(
    recipes.filter((r) => r.category === 'cold').length,
  );
  await page.getByLabel('Search recipes').fill('nonexistent');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await page.getByText('Clear filters').click();
  await page.getByLabel('Search recipes').fill('basket');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(page.locator('.brew-shelf')).toContainText('Double espresso');
});

test('guided brew, sound mixer, clock, focus and restart', async ({ page }) => {
  await page.goto('/recipes/glass-pour-over');
  await page.locator('.supplies summary').click();
  await expect(page.locator('.supplies')).toContainText('45 g');
  await page.getByRole('button', { name: 'Full screen', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByText('Start timer').click();
  await expect(page.getByRole('timer')).not.toHaveText('0:00');
  await page.getByRole('button', { name: 'Pause', exact: true }).click();
  await page.getByLabel('Reset timer').click();
  await expect(page.getByRole('timer')).toHaveText('0:00');
  await page.locator('.ambience summary').click();
  await expect(page.getByRole('slider')).toHaveCount(5);
  await page.getByLabel('Ocean waves').press('ArrowRight');
  await page.locator('.ambience summary').click();
  const playback = page.locator('.ambience .listen');
  await expect(playback).toHaveAccessibleName('Play sounds');
  await playback.click();
  await expect(playback).toHaveAccessibleName('Stop sounds');
  await playback.click();
  await expect(playback).toHaveAccessibleName('Play sounds');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.locator('.brew-list a').nth(3).click();
  await expect(page.locator('.instruction h2')).toHaveText('Bloom');
  await page.locator('.quiet').click();
  await expect(page.locator('.instruction h2')).toHaveText('Level the bed');
  await page.locator('.brew-list a').last().click();
  await page.getByText('Start again').click();
  await expect(page.locator('.quiet')).toBeDisabled();
});

test('mobile and desktop navigation, theme, glossary', async ({ page, isMobile }) => {
  await page.goto('/');
  const theme = page.getByLabel('Toggle color theme');
  await theme.click();
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await theme.click();
  if (isMobile) await page.getByLabel('Open navigation menu').click();
  await page
    .locator('header')
    .getByRole('link', { name: /Glossary/ })
    .click();
  await page.getByLabel('Search glossary').fill('acidity');
  await expect(page.getByText('Acidity', { exact: true }).first()).toBeVisible();
  await page.getByLabel('Search glossary').fill('no-such-term');
  await expect(page.getByText(/Found 0/)).toBeVisible();
  await page.getByText('Clear filters').click();
  await page.getByLabel('Glossary category').selectOption('Brewing');
  await page.getByLabel('Search glossary').fill('  extraction ');
  const term = page.locator('.term-grid article').first();
  await expect(term.locator('h2')).toHaveText('Extraction');
  await term.locator('summary').click();
  await term.getByText('Try the lab →').click();
  await expect(page).toHaveURL(/lab$/);
});

test('lessons, articles, taste quiz and recommendations', async ({ page }) => {
  await page.goto('/levels');
  await page.locator('a[href="/levels/1"]:visible').last().click();
  await page.locator('.lesson-cover summary').click();
  await expect(page.getByText(/Usually pale green/)).toBeVisible();
  await page.getByRole('button', { name: 'Mark chapter complete' }).click();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Chapter complete' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.getByText('Next chapter →').click();
  await expect(page).toHaveURL(/levels\/2$/);
  await page.getByText('← All chapters').click();
  await expect(page.getByText('1 of 6 chapters complete')).toBeVisible();
  await page.getByText('Continue reading →').click();
  await expect(page).toHaveURL(/levels\/2$/);
  await page.goto('/articles');
  await page.getByPlaceholder(/Search articles/).fill('unfindable');
  await expect(page.getByText('Found 0 articles')).toBeVisible();
  await page.getByText('Clear filters').click();
  await page.getByPlaceholder(/Search articles/).fill('grind size');
  await page.locator('a[href="/articles/how-grind-size-affects-taste"]').first().click();
  await expect(page.locator('h1').first()).toContainText('Grind Size');
  await page.goto('/quiz');
  for (let n = 1; n <= 5; n++) {
    await expect(page.getByText('Question ' + n + ' of 5')).toBeVisible();
    await page.locator('[data-slot=card-content] button').first().click();
  }
  await expect(page.getByRole('link', { name: /Brew a cone pour-over/ })).toHaveAttribute(
    'href',
    '/recipes/v60-pour-over',
  );
  await page.getByText('View All Recommendations').click();
  await page.getByRole('tab', { name: 'Dark Roast' }).click();
  await expect(page.getByRole('tab', { name: 'Dark Roast' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
});

test('wizard, brew lab settings and reset', async ({ page }) => {
  await page.goto('/wizard');
  for (const [i, answer] of [
    'Complete Beginner',
    'Mild & Smooth',
    'Fruity & Bright',
    'Light',
    'Quick',
    'Low Caffeine',
    'Brazil',
    'Budget',
  ].entries()) {
    await page
      .getByRole('button', { name: new RegExp('^' + answer, 'i') })
      .first()
      .click();
    if (i === 2 || i === 6) await page.getByRole('button', { name: 'Continue' }).click();
  }
  await page.getByText('Start Over').click();
  await expect(page.getByText('Coffee finder', { exact: true }).first()).toBeVisible();
  await page.goto('/lab');
  const value = page.getByTestId('extraction-value');
  const initial = await value.textContent();
  await page.getByTestId('control-grind').press('End');
  await expect(value).not.toHaveText(initial!);
  await expect(value).toContainText('Under-extracted');
  await page.getByRole('button', { name: 'Rich', exact: true }).click();
  await expect(value).toContainText('Over-extracted');
  await page.locator('.dials summary').click();
  await page.getByTestId('control-brewTime').press('Home');
  await expect(page.getByTestId('control-brewTime')).toHaveValue('90');
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(value).toHaveText(initial!);
});

test('learning entry points and chapter navigation', async ({ page, isMobile }) => {
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Open navigation menu' });
  if (isMobile) {
    await menu.click();
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
    await menu.click();
  }
  await page.locator('header').getByRole('link', { name: 'Learn', exact: true }).click();
  await expect(page.locator('.print-grid li')).toHaveCount(6);
  if (isMobile) await menu.click();
  await page
    .locator('header')
    .getByRole('link', { name: /Start learning/ })
    .click();
  await expect(page.locator('h1')).toHaveText('From cherry to bean');
  await page.goto('/levels/6');
  await page.getByText('Pick a brew →').click();
  await expect(page.locator('h1')).toHaveText('Pick your brew');
});

test('audio is opt-in, emits a signal and closes on navigation', async ({ page }) => {
  await page.addInitScript(() => {
    const contexts: AudioContext[] = [];
    let analyser: AnalyserNode | undefined;
    class ObservedAudio extends AudioContext {
      constructor() {
        super();
        contexts.push(this);
      }
      createGain() {
        const gain = super.createGain();
        if (!analyser) {
          analyser = this.createAnalyser();
          gain.connect(analyser);
        }
        return gain;
      }
    }
    Object.assign(window, {
      AudioContext: ObservedAudio,
      audioState: () => contexts.map((ctx) => ctx.state),
      audible: () => {
        if (!analyser) return false;
        const values = new Float32Array(analyser.fftSize);
        analyser.getFloatTimeDomainData(values);
        return values.some((v) => Math.abs(v) > 0.0001);
      },
    });
  });
  const states = () => page.evaluate(() => Reflect.get(window, 'audioState')());
  await page.goto('/recipes/kopi');
  expect(await states()).toEqual([]);
  await page.getByText('Play sounds').click();
  await expect.poll(() => page.evaluate(() => Reflect.get(window, 'audible')())).toBe(true);
  await page.getByText('All recipes', { exact: true }).click();
  await expect.poll(states).toEqual(['closed']);
});

test('stalled audio startup releases the context and allows a fresh attempt', async ({ page }) => {
  await page.clock.install();
  await page.addInitScript(() => {
    // Reproduce an output device that never finishes starting, once.
    const resume = AudioContext.prototype.resume;
    AudioContext.prototype.resume = function () {
      AudioContext.prototype.resume = resume;
      Object.assign(window, { stalledAudio: this });
      return new Promise<void>(() => {});
    };
  });
  await page.goto('/recipes/glass-pour-over');
  const play = page.getByRole('button', { name: 'Play sounds' });
  await play.click();
  await page.waitForFunction(() => Reflect.has(window, 'stalledAudio'));
  await page.clock.fastForward(8500);
  await expect(page.getByRole('alert').filter({ hasText: 'Audio unavailable' })).toBeVisible();
  await expect.poll(() => page.evaluate(() => Reflect.get(window, 'stalledAudio').state)).toBe('closed');
  await expect(play).toBeEnabled();
  await page.getByText('Next step').click();
  await expect(page.locator('.instruction h2')).toHaveText('Grind the beans');
  await play.click();
  await page.getByRole('button', { name: 'Stop sounds' }).click();
  await expect(play).toBeEnabled();
  await expect(page.getByText(/Audio unavailable/)).toHaveCount(0);
});
