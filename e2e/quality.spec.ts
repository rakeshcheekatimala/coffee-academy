import { articles } from '../lib/content/articles';
import { levels } from '../lib/content/levels';
import { stages } from '../lib/content/stages';

import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { recipes } from '../lib/content/recipes';

test.use({ timezoneId: 'Asia/Singapore', viewport: { width: 1100, height: 750 } });
test('release budgets, headers, discoverability and accessibility', async ({ page }) => {
  test.setTimeout(150000);
  const metrics: Record<string, unknown> = {};
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    const telemetry = { cls: 0, lcp: 0 };
    Object.assign(window, { telemetry });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as (PerformanceEntry & {
        hadRecentInput: boolean;
        value: number;
      })[]) {
        if (!entry.hadRecentInput) telemetry.cls += entry.value;
      }
    }).observe({ type: 'layout-shift', buffered: true });
    new PerformanceObserver((list) => {
      telemetry.lcp = list.getEntries().at(-1)?.startTime || 0;
    }).observe({ type: 'largest-contentful-paint', buffered: true });
  });
  for (const path of [
    '/',
    '/lab',
    '/glossary',
    '/levels',
    '/levels/1',
    '/articles',
    '/recipes',
    ...recipes.map((r) => '/recipes/' + r.id),
  ]) {
    const response = await page.goto(path);
    expect(response?.headers()['content-security-policy']).toContain("frame-ancestors 'none'");
    expect(response?.headers()['x-content-type-options']).toBe('nosniff');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{20}/);
    await expect(page).toHaveTitle(/Coffee Academy/);
    await expect
      .poll(() => page.evaluate(() => Reflect.get(window, 'telemetry').lcp))
      .toBeGreaterThan(0);
    await page.waitForLoadState('networkidle');
    const sample = await page.evaluate(() => {
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      const scripts = resources.filter((r) => r.name.split('?')[0].endsWith('.js'));
      const kb = (rs: PerformanceResourceTiming[]) =>
        Math.ceil(rs.reduce((sum, r) => sum + r.encodedBodySize, 0) / 1024);
      return {
        jsKiB: kb(scripts),
        totalKiB: kb([
          ...resources,
          ...(performance.getEntriesByType('navigation') as PerformanceResourceTiming[]),
        ]),
        cls: Number(Reflect.get(window, 'telemetry').cls.toFixed(4)),
        lcpMs: Math.ceil(Reflect.get(window, 'telemetry').lcp),
        overflow: document.documentElement.scrollWidth > innerWidth,
      };
    });
    metrics[path] = sample;
    expect.soft(sample.jsKiB, path).toBeGreaterThan(0);
    expect.soft(sample.jsKiB, path).toBeLessThan(245);
    expect.soft(sample.totalKiB, path).toBeLessThan(450);
    expect.soft(sample.lcpMs, path).toBeLessThan(2500);
    expect.soft(sample.cls, path).toBeLessThan(0.1);
    expect.soft(sample.overflow, path).toBe(false);
    if (path === '/recipes/glass-pour-over') {
      await page.locator('.ambience summary').click();
      await page.locator('.supplies summary').click();
    }
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect
      .soft(
        result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
        path,
      )
      .toEqual([]);
  }
  mkdirSync('artifacts', { recursive: true });
  writeFileSync('artifacts/metrics.json', JSON.stringify(metrics, null, 2));
  expect(errors).toEqual([]);
});

test('record verified tour', async ({ page }) => {
  test.setTimeout(60000);
  let frame = 0;
  const snap = async () => {
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: 'artifacts/frames/' + String(++frame).padStart(2, '0') + '.png',
      animations: 'disabled',
    });
  };
  await page.goto('/');
  await expect(page.locator('.morning h1')).toContainText('seed to sip');
  await snap();
  await page.getByText('Brew with me').click();
  await page.getByLabel('Full screen', { exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await snap();
  for (let i = 0; i < 3; i++) await page.getByText('Next step').click();
  await page.getByText('Start timer').click();
  await expect(page.locator('.instruction')).toContainText('Bloom');
  await snap();
  await page.getByText('Play sounds').click();
  await expect(page.getByText('Stop sounds')).toBeVisible();
  await page.locator('.ambience summary').click();
  await snap();
  await page.goto('/recipes');
  await expect(page.locator('.brew-shelf a')).toHaveCount(6);
  await snap();
  await page.locator('.brew-shelf a[href="/recipes/espresso"]').click();
  await page.getByLabel('Full screen', { exact: true }).click();
  for (let i = 0; i < 3; i++) await page.getByText('Next step').click();
  await expect(page.locator('.instruction')).toContainText('36 g');
  await snap();
  for (const path of [
    'levels',
    'levels/1',
    'articles',
    'glossary',
    'quiz',
    'wizard',
    'explore',
    'recommendations',
    'brew-of-the-week',
    'lab',
  ]) {
    await page.goto('/' + path);
    await expect(page.locator('h1').first()).toBeVisible();
    if (path === 'levels/1') await page.locator('.lesson-cover summary').click();
    if (path === 'lab') await page.getByTestId('control-grind').press('End');
    if (path === 'glossary') await page.getByLabel('Search glossary').fill('aroma');
    if (path === 'recommendations') await page.getByRole('tab', { name: 'Dark Roast' }).click();
    if (path === 'articles') await page.getByLabel('Search articles').fill('grind size');
    if (path === 'quiz') await page.locator('[data-slot=card-content] button').first().click();
    if (path === 'wizard') await page.getByRole('button', { name: /Complete Beginner/ }).click();
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await snap();
  }
});

test('all recipe steps and every lesson and article render', async ({ page, request }) => {
  test.setTimeout(120000);
  for (const recipe of recipes) {
    const response = await page.goto('/recipes/' + recipe.id);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText(recipe.title);
    await expect(page.locator('.brew-list li')).toHaveCount(recipe.steps.length);
    const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
    expect(ld.recipeInstructions.map((s: { text: string }) => s.text)).toEqual(
      recipe.steps.map((s) => s.instruction),
    );
    for (const label of stages[recipe.id]) {
      await expect(page.locator('.instruction h2')).toHaveText(label);
      await page.locator('.brew-panel .primary-brew').click();
    }
    await expect(page.locator('.quiet')).toBeDisabled();
  }
  for (const route of [
    ...articles.map((a) => '/articles/' + a.slug),
    ...levels.map((l) => '/levels/' + l.id),
    '/brew-of-the-week',
    '/explore',
  ]) {
    expect((await page.goto(route))?.status(), route).toEqual(200);
    await expect(page.locator('h1').first()).toBeVisible();
  }
  expect((await request.get('/recipes/not-on-menu')).status()).toBe(404);
});

test('no script dependency for ingredients or instructions', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto('/recipes/kopi');
  await page.locator('.supplies summary').click();
  await expect(page.locator('.supplies')).toContainText('Cloth coffee filter');
  await expect(page.locator('.brew-list li')).toHaveCount(5);
  await page.close();
});

test('silent, private, narrow and reduced-motion fallback', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' });
  await page.addInitScript(() => {
    Object.defineProperty(window, 'AudioContext', { value: undefined });
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('Unavailable');
      },
    });
  });
  await page.goto('/recipes');
  await page.locator('.places summary').click();
  await page.getByLabel('Choose country').selectOption('world');
  await expect(page.getByLabel('Choose country')).toHaveValue('world');
  await page.goto('/');
  await page.getByText('Brew with me').click();
  await expect(page.locator('.stream')).toHaveCSS('animation-name', 'none');
  await expect(page.locator('.motion-toggle')).toHaveCSS('display', 'none');
  const expand = page.locator('.expand');
  await expand.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Shift+Tab');
  await expect(page.locator('.ambience summary')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(expand).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(expand).toBeFocused();
  await page.getByText('Play sounds').click();
  await expect(page.getByRole('alert').filter({ hasText: 'Audio unavailable' })).toBeVisible();
  await page.getByText('Next step').click();
  await expect(page.locator('.instruction h2')).toHaveText('Grind the beans');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('accessibility across academy sections', async ({ page }) => {
  test.setTimeout(90000);
  for (const route of [
    'levels',
    'articles',
    'glossary',
    'quiz',
    'wizard',
    'explore',
    'recommendations',
    'brew-of-the-week',
    'lab',
    ...articles.map((a) => 'articles/' + a.slug),
    ...levels.map((l) => 'levels/' + l.id),
  ]) {
    await page.goto('/' + route);
    await page.waitForLoadState('networkidle');
    // Wait for the existing card entrance animations before measuring foreground contrast.
    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll('[style*="opacity"]')).every(
        (el) => !el.getClientRects().length || ['0', '1'].includes(getComputedStyle(el).opacity),
      ),
    );
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect
      .soft(
        result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
        route,
      )
      .toEqual([]);
  }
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

test('dark theme reflows at 320px, lessons survive blocked storage and WebGL is optional', async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw Error('Blocked');
      },
    });
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  for (const path of [
    '/',
    '/levels',
    '/levels/1',
    '/levels/6',
    '/glossary',
    '/lab',
    '/articles',
    '/articles/how-grind-size-affects-taste',
    '/recipes',
    '/quiz',
    '/wizard',
    '/recommendations',
    '/explore',
    '/brew-of-the-week',
  ]) {
    await page.goto(path);
    await expect(page.locator('main h1')).toHaveCount(1);
    if (path === '/levels/1') {
      await page.getByText('Mark chapter complete').click();
      await expect(page.getByText(/Progress could not be saved/)).toBeVisible();
    }
    if (path === '/lab') {
      await page.getByRole('button', { name: 'Bright', exact: true }).click();
      await expect(page.getByTestId('extraction-value')).toContainText('Under-extracted');
      await page.locator('.dials summary').click();
    }
    expect
      .soft(await page.evaluate(() => document.documentElement.scrollWidth), path)
      .toBeLessThanOrEqual(320);
    if (['/', '/lab', '/levels/1', '/glossary', '/recipes'].includes(path)) {
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect
        .soft(
          result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
          path,
        )
        .toEqual([]);
    }
  }
});
