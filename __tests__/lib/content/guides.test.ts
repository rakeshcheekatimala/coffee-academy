import { getRecipe, recipes } from '@/lib/content/recipes';
import { stages } from '@/lib/content/stages';
import { regions, suggest } from '@/components/brew/Region';

test('recipes have unique IDs, matching steps and stable references', () => {
  expect(Object.keys(stages).sort()).toEqual(recipes.map((r) => r.id).sort());
  for (const recipe of recipes) {
    expect(recipe.id).toMatch(/^[a-z0-9-]+$/);
    expect(stages[recipe.id].length).toBeGreaterThan(0);
    expect(recipe.steps.map((s) => s.step)).toEqual(stages[recipe.id].map((_, i) => i + 1));
  }
  for (const [, , a, , b] of Object.values(regions)) {
    expect(getRecipe(a)).toBeDefined();
    expect(getRecipe(b)).toBeDefined();
  }
});

test('time zone first, explicit language region second, neutral when uncertain', () => {
  expect(suggest('Asia/Singapore', 'en-US')).toBe('SG');
  expect(suggest('UTC', 'it-IT')).toBe('IT');
  expect(suggest('UTC', 'en')).toBe('world');
  expect(suggest('UTC', '')).toBe('world');
});
