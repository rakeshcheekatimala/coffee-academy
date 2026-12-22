import { test, expect } from '@playwright/test';
import { recipes } from '../lib/content/recipes';
test.use({ timezoneId: 'Asia/Singapore' });

test('country override, discovery and search', async ({ page }) => {
  await page.goto('/');
  const country = page.getByLabel('Choose country');
  await expect(country).toHaveValue('SG');
  await expect(page.getByRole('link', { name: /Kopi at home/ })).toBeVisible();
  await country.selectOption('IT');
  await page.getByRole('link', { name: 'All recipes →' }).click();
  await expect(country).toHaveValue('IT');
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
  await page.getByText('Play sounds').click();
  await page.getByText('Stop sounds').click();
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
});

test('lessons, articles, taste quiz and recommendations', async ({ page }) => {
  await page.goto('/levels');
  await page.locator('a[href="/levels/1"]:visible').last().click();
  await page.getByText('Next Level').click();
  await expect(page).toHaveURL(/levels\/2$/);
  await page.goto('/articles');
  await page.getByPlaceholder(/Search articles/).fill('grind size');
  await page.locator('a[href="/articles/how-grind-size-affects-taste"]').first().click();
  await expect(page.locator('h1').first()).toContainText('Grind Size');
  await page.goto('/quiz');
  for (let n = 1; n <= 5; n++) {
    await expect(page.getByText('Question ' + n + ' of 5')).toBeVisible();
    await page.locator('[data-slot=card-content] button').first().click();
  }
  await page.getByText('View All Recommendations').click();
  await page.getByRole('tab', { name: 'Dark Roast' }).click();
  await expect(page.getByRole('tab', { name: 'Dark Roast' })).toHaveAttribute('aria-selected', 'true');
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
  await expect(page.getByText('Coffee Finder Wizard')).toBeVisible();
  await page.goto('/lab');
  const value = page.getByTestId('extraction-value');
  const initial = await value.textContent();
  await page.getByTestId('control-grind').press('End');
  await expect(value).not.toHaveText(initial!);
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(value).toHaveText(initial!);
});
