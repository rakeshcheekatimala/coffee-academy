import type { Recipe } from '@/lib/types';

export const guides: Recipe[] = [
  {
    id: 'glass-pour-over',
    title: 'Glass pour-over',
    category: 'hot',
    difficulty: 'medium',
    description:
      'A clear, unhurried brew for two. Watch the waterline between pours and let the paper do the work.',
    time: '5 minutes',
    servings: 2,
    coffeeAmount: '45 g',
    waterAmount: '750 g',
    waterTemp: '93°C',
    brewTime: '4–5 min',
    grindSize: 'medium-coarse',
    ingredients: [
      { name: 'Coffee', amount: '45', unit: 'g' },
      { name: 'Filtered water', amount: '750', unit: 'g' },
    ],
    tools: ['Hourglass brewer (1 L)', 'Bonded paper filter', 'Kettle', 'Burr grinder', 'Scale'],
    steps: [
      {
        step: 1,
        instruction:
          'Set the thicker side of the folded paper against the spout. Rinse with hot water and empty the carafe.',
      },
      { step: 2, instruction: 'Weigh 45 g of beans and grind to the texture of coarse sand.' },
      {
        step: 3,
        instruction:
          'Tip the grounds into the filter. Gently shake the brewer level and zero the scale.',
      },
      {
        step: 4,
        instruction:
          'Start the clock. Wet every patch of coffee with 100 g of water and watch the bubbles rise.',
        duration: '0:00 · 100 g',
      },
      {
        step: 5,
        instruction: 'At 30 seconds, trace small circles over the grounds until the scale reads 200 g.',
        duration: '0:30 · 200 g',
      },
      {
        step: 6,
        instruction: 'At one minute, look for a small drop in the waterline. Pour gently to 300 g.',
        duration: '1:00 · 300 g',
      },
      {
        step: 7,
        instruction:
          'Let the water fall a finger’s width between pours. Add about 100 g each time, stopping at 750 g total.',
        duration: 'To 750 g',
      },
      {
        step: 8,
        instruction:
          'Let the final drops fall. Aim to finish around four to five minutes from the first pour.',
        duration: '4–5 min',
      },
      {
        step: 9,
        instruction: 'Lift out the paper, swirl the coffee together and divide between two cups.',
      },
    ],
    tips: [
      'Keep the spout open so air can escape.',
      'Leave the scale running. Every pour target includes the water already added.',
    ],
  },
  {
    id: 'espresso',
    title: 'Double espresso',
    category: 'hot',
    difficulty: 'hard',
    description:
      'A short, concentrated cup. Start near 9 bar of brew pressure if adjustable, then let the flavor guide your next shot.',
    time: '3 minutes',
    servings: 1,
    coffeeAmount: '18 g',
    waterAmount: '36 g out',
    waterTemp: '93°C',
    brewTime: '25–30 sec',
    grindSize: 'fine',
    ingredients: [
      { name: 'Coffee', amount: '18', unit: 'g' },
      { name: 'Water', amount: 'Fill', unit: 'reservoir' },
    ],
    tools: ['Espresso machine', '18 g double basket', 'Espresso burr grinder', 'Tamper', '0.1 g scale'],
    steps: [
      { step: 1, instruction: 'Warm the machine according to its manual. Wipe the basket dry.' },
      { step: 2, instruction: 'Grind 18 g finely into the basket. Spread evenly to remove any gaps.' },
      { step: 3, instruction: 'Tamp level, clear the rim and lock the handle into the machine.' },
      {
        step: 4,
        instruction:
          'Zero the scale under your cup. Start the pump and clock together. Stop near 36 g in the cup.',
        duration: '25–30 sec',
      },
      { step: 5, instruction: 'Stir and taste. Record the time and the first flavor you notice.' },
    ],
    tips: [
      'Fast and sharp? Check for uneven flow, then go a little finer.',
      'Slow and drying? Try coarser. Keep the dose and yield fixed while testing.',
    ],
  },
  {
    id: 'kopi',
    title: 'Kopi at home',
    category: 'hot',
    difficulty: 'easy',
    description:
      'A Singapore coffee-shop favorite, adapted for one mug. A cloth filter gives this dark brew a soft finish.',
    time: '4 minutes',
    servings: 1,
    coffeeAmount: '20 g',
    waterAmount: '200 g',
    waterTemp: '93°C',
    brewTime: '2 min',
    grindSize: 'medium-coarse',
    ingredients: [
      { name: 'Local kopi grounds', amount: '20', unit: 'g' },
      { name: 'Hot water', amount: '200', unit: 'g' },
      { name: 'Sweetened condensed milk', amount: '15', unit: 'g' },
    ],
    tools: ['Cloth coffee filter', 'Heatproof jug', 'Kettle', 'Mug', 'Scale'],
    steps: [
      {
        step: 1,
        instruction: 'Rinse a clean cloth filter with hot water and secure it inside a heatproof jug.',
      },
      { step: 2, instruction: 'Add 20 g of kopi grounds to the cloth.' },
      {
        step: 3,
        instruction: 'Pour in 200 g of water, wetting the grounds evenly. Steep for two minutes.',
        duration: '2 min',
      },
      {
        step: 4,
        instruction:
          'Lift the filter by its handle and let it drain. Put the condensed milk in your mug.',
      },
      {
        step: 5,
        instruction: 'Pour the coffee over the milk. Stir from the bottom and taste before adding more.',
      },
    ],
    tips: [
      'For kopi-o, leave out the milk and sweeten with sugar to taste.',
      'For an iced version, dissolve the milk first, then pour over ice in a suitable glass.',
    ],
  },
  {
    id: 'iced-phin',
    title: 'Vietnamese iced coffee',
    category: 'cold',
    difficulty: 'easy',
    description: 'A slow metal-filter drip over sweet milk, finished with a tumble of ice.',
    time: '6 minutes',
    servings: 1,
    coffeeAmount: '18 g',
    waterAmount: '110 g',
    waterTemp: '94°C',
    brewTime: '4–6 min',
    grindSize: 'medium',
    ingredients: [
      { name: 'Dark roast', amount: '18', unit: 'g' },
      { name: 'Water', amount: '110', unit: 'g' },
      { name: 'Condensed milk', amount: '20', unit: 'g' },
      { name: 'Ice', amount: '1', unit: 'cup' },
    ],
    tools: ['Phin brewer', 'Kettle', 'Heatproof cup', 'Tall glass', 'Scale'],
    steps: [
      {
        step: 1,
        instruction: 'Spoon the condensed milk into a heatproof cup. Rest the metal filter on top.',
      },
      { step: 2, instruction: 'Add the grounds and place the insert lightly over them.' },
      {
        step: 3,
        instruction: 'Add 20 g of hot water. Let the coffee swell for 30 seconds.',
        duration: '30 sec',
      },
      { step: 4, instruction: 'Pour in the remaining 90 g and cover. Wait for the drip to slow.' },
      {
        step: 5,
        instruction: 'Remove the brewer, stir the coffee into the milk, then pour into a glass of ice.',
      },
    ],
    tips: ['If the filter stalls, try a slightly coarser grind on the next cup.'],
  },
];
