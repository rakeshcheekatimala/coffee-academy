import { GlossaryTerm } from '@/lib/types';

export const glossary: GlossaryTerm[] = [
  {
    term: 'Acidity',
    definition:
      'The bright, tangy quality in coffee that makes it taste "alive." Not to be confused with sourness, which is unpleasant. Acidity can be described as bright, crisp, or wine-like.',
    category: 'Tasting',
    example: 'Ethiopian coffees often have high acidity with citrus notes.',
  },
  {
    term: 'Arabica',
    definition:
      'A coffee species often grown at higher elevations. The variety, growing conditions and roast all shape how it tastes.',
    category: 'Coffee Types',
    example: 'Compare two arabica coffees with different processing methods.',
  },
  {
    term: 'Aroma',
    definition:
      'The smell of coffee, which is closely linked to taste. Aroma can be fruity, nutty, chocolatey, floral, or earthy.',
    category: 'Tasting',
    example: "The aroma of freshly ground coffee is one of life's simple pleasures.",
  },
  {
    term: 'Body',
    definition:
      'The weight and texture of coffee in your mouth. Can be light (tea-like), medium (balanced), or full (rich and creamy).',
    category: 'Tasting',
    example: 'French press coffee typically has a full body, while pour-over has a lighter body.',
  },
  {
    term: 'Bloom',
    definition:
      'The first wetting of the grounds in a pour-over. Escaping gas can make the coffee swell and bubble.',
    category: 'Brewing',
    example: 'Watch for dry patches as you wet the grounds, then pause before the next pour.',
  },
  {
    term: 'Burr Grinder',
    definition:
      'A grinder that breaks beans between two ridged surfaces. The gap between them controls the size of the grounds.',
    category: 'Equipment',
    example: 'A small move toward fine can slow a fast pour-over.',
  },
  {
    term: 'Cold Brew',
    definition: 'Coffee steeped in cool water for several hours before straining.',
    category: 'Brewing Methods',
    example: 'Compare a chilled hot brew with a cold brew from the same bag.',
  },
  {
    term: 'Crema',
    definition:
      'The golden foam on espresso, formed as gas escapes from the coffee when the pressure drops.',
    category: 'Espresso',
    example:
      'Notice the foam, then stir and taste. A thick cap alone cannot tell you how a shot tastes.',
  },
  {
    term: 'Cupping',
    definition:
      'A professional method of tasting and evaluating coffee. Coffee is brewed in small cups and tasted systematically to identify flavors, aromas, and defects.',
    category: 'Tasting',
    example: 'Coffee professionals use cupping to evaluate coffee quality.',
  },
  {
    term: 'Extraction',
    definition:
      'The process of water dissolving material from the coffee grounds. Grind, contact time and temperature all play a part.',
    category: 'Brewing',
    example: 'Compare two brews with the same dose and water but different grind sizes.',
  },
  {
    term: 'French Press',
    definition:
      'An immersion brewing method where coffee grounds steep in hot water, then are separated by pressing a plunger through a mesh filter. Produces full-bodied coffee.',
    category: 'Brewing Methods',
    example: 'French press is one of the easiest ways to make great coffee at home.',
  },
  {
    term: 'Grind Size',
    definition:
      'How fine or coarse the particles of ground coffee are. Finer particles expose more surface to water.',
    category: 'Brewing',
    example: 'Try fine grounds for espresso and coarser grounds in a French press.',
  },
  {
    term: 'Honey Process',
    definition: 'A method of drying coffee with some of the sticky fruit layer still on the seed.',
    category: 'Processing',
    example: 'The word honey refers to that sticky layer. No honey needs to be added.',
  },
  {
    term: 'Latte Art',
    definition:
      'Decorative patterns created by pouring steamed milk into espresso. Common patterns include hearts, rosettas, and tulips. Requires skill and practice.',
    category: 'Espresso',
    example: 'The barista created beautiful latte art in my cappuccino.',
  },
  {
    term: 'Natural Process',
    definition:
      'A coffee processing method where coffee cherries are dried whole with the fruit still attached. Results in fruity, wine-like flavors. Also called "dry process."',
    category: 'Processing',
    example: 'Natural processed Ethiopian coffees often taste like blueberries.',
  },
  {
    term: 'Pour-Over',
    definition:
      'A method of pouring water over a bed of ground coffee held in a filter. Gravity pulls the water through.',
    category: 'Brewing Methods',
    example: 'Watch the water level as you pour and time how long it takes to drain.',
  },
  {
    term: 'Ratio',
    definition:
      'The amounts of coffee and water compared by weight. For filter coffee, the dose comes first.',
    category: 'Brewing',
    example: 'A ratio of 1 to 16 means 15 g of coffee and 240 g of water.',
  },
  {
    term: 'Robusta',
    definition:
      "A coffee species that's hardier and more disease-resistant than Arabica. Has higher caffeine content and stronger, more bitter flavor. Often used in espresso blends.",
    category: 'Coffee Types',
    example: 'Robusta beans are commonly used in instant coffee and some espresso blends.',
  },
  {
    term: 'Roast Level',
    definition:
      'How far a roaster develops a coffee with heat. Color and aroma change during roasting.',
    category: 'Roasting',
    example: 'Taste a light and a dark roast side by side. Look for fruit, caramel and toast.',
  },
  {
    term: 'Single Origin',
    definition:
      'Coffee that comes from a single geographic location, farm, or region. Allows you to taste the unique characteristics of that specific place.',
    category: 'Coffee Types',
    example: 'This single origin Ethiopian coffee has distinct blueberry notes.',
  },
  {
    term: 'Specialty Coffee',
    definition:
      'Coffee valued for distinctive qualities such as flavor, how it was grown or the way it was processed.',
    category: 'Coffee Types',
    example: 'Ask which qualities led a roaster to choose a particular lot.',
  },
  {
    term: 'Steaming',
    definition:
      'The process of heating and texturing milk using steam from an espresso machine. Creates microfoam for lattes and cappuccinos.',
    category: 'Espresso',
    example: 'Properly steamed milk should be silky and smooth, not bubbly.',
  },
  {
    term: 'Tamping',
    definition: 'Pressing the grounds into a compact, level bed in an espresso basket.',
    category: 'Espresso',
    example:
      'Distribute the grounds first, then press straight down and check that the surface is level.',
  },
  {
    term: 'Washed Process',
    definition:
      'A coffee processing method where the coffee cherry\'s fruit is removed before drying. Results in clean, bright flavors that highlight the bean\'s characteristics. Also called "wet process."',
    category: 'Processing',
    example: 'Washed processed coffees are known for their clean, bright acidity.',
  },
];

export const getGlossaryTerm = (term: string): GlossaryTerm | undefined => {
  return glossary.find((item) => item.term.toLowerCase() === term.toLowerCase());
};

export const getGlossaryByCategory = (category: string): GlossaryTerm[] => {
  return glossary.filter((item) => item.category === category);
};

export const getAllGlossaryTerms = (): GlossaryTerm[] => {
  return glossary;
};

export const getGlossaryCategories = (): string[] => {
  const categories = new Set(glossary.map((term) => term.category));
  return Array.from(categories).sort();
};
