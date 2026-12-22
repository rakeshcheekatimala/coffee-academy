import { tasteMatch } from '@/lib/content/taste';
import { getRecipe } from '@/lib/content/recipes';

test('every taste combination leads to a published brew', () => {
  const profiles = new Set();
  for (const note of ['fruity', 'floral', 'chocolatey', 'earthy'])
    for (const strength of ['light', 'medium', 'strong'])
      for (const acidity of ['low', 'medium', 'high'])
        for (const time of ['morning', 'afternoon', 'allday'])
          for (const milk of ['black', 'milk', 'sweet']) {
            const result = tasteMatch({ 1: note, 2: strength, 3: acidity, 4: time, 5: milk });
            profiles.add(result.profile);
            expect(getRecipe(result.recipe)).toBeDefined();
          }
  expect(profiles.size).toBe(4);
});
