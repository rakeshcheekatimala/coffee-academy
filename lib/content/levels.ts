import type { Level, ContentSection } from '@/lib/types';
import type { Subject } from '@/components/field/Plate';

type Chapter = Level & {
  subject: Subject;
  question: string;
  answer: string;
  exercise: string;
  practice: [string, string];
};
const paragraph = (title: string, content: string): ContentSection => ({
  type: 'text',
  title,
  content,
});

export const levels: Chapter[] = [
  {
    id: 1,
    unlocked: true,
    title: 'From cherry to bean',
    subject: 'cherry',
    description: 'Follow a ripe fruit through processing, drying and roasting.',
    question: 'What color is a coffee bean before roasting?',
    answer:
      'Usually pale green, sometimes with a yellow tint. The brown color develops in the roaster.',
    exercise:
      'Read a coffee bag. Can you find a growing region, a processing method and a roast level? Pick one detail to compare next time.',
    practice: ['Read about single origins', '/articles/what-is-single-origin-coffee'],
    content: {
      sections: [
        paragraph(
          'Inside the cherry',
          'Coffee grows on shrubs in warm regions. Most ripe cherries hold two seeds, flat sides facing each other. Those seeds become the beans in your grinder. Arabica and robusta are two kinds you’ll see on bags.',
        ),
        paragraph(
          'Fruit on or fruit off?',
          'For a natural coffee, producers dry the whole cherry before removing the fruit. For a washed coffee, they remove the skin, pulp and sticky layer before drying. A honey process leaves some of that sticky layer on the seed.',
        ),
        paragraph(
          'Where the brown comes from',
          'Heat turns the dried seeds brown and develops aromas. A lighter roast can leave more of the fruit or flower notes easy to notice. A darker roast often brings out toasted, smoky flavors. Try a medium roast as a reference.',
        ),
      ],
    },
  },
  {
    id: 2,
    unlocked: true,
    title: 'A little brew kit',
    subject: 'grinder',
    description: 'Choose a brewer and learn what each tool does for your cup.',
    question: 'Which tool helps you repeat yesterday’s best cup?',
    answer:
      'A scale. A scoop can hold quite different weights depending on the beans and how finely you grind them.',
    exercise:
      'Put your empty brewer on a scale, zero it, then add coffee. Zero it again before pouring to track only the water.',
    practice: ['Set up a French press', '/recipes/french-press'],
    content: {
      sections: [
        paragraph(
          'Start with what you have',
          'A press, kettle, timer and ground coffee are enough for a first brew. A paper cone needs filters too. If you buy ground coffee, tell the roaster which brewer you use.',
        ),
        paragraph(
          'Inside the grinder',
          'Two ridged burrs break the beans apart. Narrowing the gap gives finer grounds. A blade grinder chops in bursts, so you may find both dust and chunks in the same batch.',
        ),
        paragraph(
          'The pour',
          'A narrow kettle spout helps you place a slow stream over a filter. With a press, the grounds steep in the water, so the shape of the spout matters less.',
        ),
      ],
    },
  },
  {
    id: 3,
    unlocked: true,
    title: 'What water takes',
    subject: 'cone',
    description: 'Separate the strength of a drink from the way it was extracted.',
    question: 'Does adding water to a finished cup change extraction?',
    answer:
      'Once the grounds are out, extra water dilutes the drink. The amount already extracted from the beans stays the same.',
    exercise:
      'Split a brewed coffee between two cups. Stir a teaspoon of water into one. Taste both as they cool and compare the intensity.',
    practice: ['Experiment in the lab', '/lab'],
    content: {
      sections: [
        paragraph(
          'Extraction',
          'Water dissolves some of the material in ground coffee. What enters the cup depends on grind size, temperature, time and how evenly the water reaches the grounds.',
        ),
        paragraph(
          'A ratio you can repeat',
          'For a filter brew, try 15 g of coffee with 240 g of water. That is one part coffee to sixteen parts water by weight. Double both to brew more at the same ratio.',
        ),
        paragraph(
          'Read the first pour',
          'Freshly roasted coffee can release gas and puff up when wet. A small first pour, called the bloom, gives gas time to escape. Look for dry spots before continuing.',
        ),
      ],
    },
  },
  {
    id: 4,
    unlocked: true,
    title: 'Three ways to brew',
    subject: 'book',
    description: 'Compare steeping, pouring and brewing under pressure.',
    question: 'Why might a press taste heavier than a paper pour-over?',
    answer:
      'The metal screen can let more oils and tiny particles through. Paper catches more of them, often giving a lighter texture.',
    exercise:
      'Brew a press as usual. Pass half of the finished drink through a rinsed paper filter. Compare the texture with the unfiltered half.',
    practice: ['Choose a guided brew', '/recipes'],
    content: {
      sections: [
        paragraph(
          'Steep',
          'In a French press, water surrounds the grounds for several minutes. Press gently and pour the coffee off the grounds when it tastes right.',
        ),
        paragraph(
          'Pour',
          'In a filter cone, gravity draws water through a bed of grounds. A steady pour can help wet the bed evenly. Watch how long it takes to drain.',
        ),
        paragraph(
          'Pressurize',
          'An espresso machine pushes water through a compact bed of finely ground coffee. Weigh the finished shot as well as the dry dose. For example, start with 18 g in a suitable basket and stop at 36 g in the cup.',
        ),
      ],
    },
  },
  {
    id: 5,
    unlocked: true,
    title: 'Taste in three sips',
    subject: 'cup',
    description: 'Find your own words for aroma, texture and the finish.',
    question: 'Can coffee remind you of peach without any fruit added?',
    answer:
      'Yes. Tasting notes describe a memory of a smell or flavor. You might call that same cup apricot or simply juicy.',
    exercise:
      'As the coffee cools, write a word for each sip. Compare your words with the bag only after you finish.',
    practice: ['Find your taste', '/quiz'],
    content: {
      sections: [
        paragraph(
          'First, smell',
          'Smell the dry grounds. Once you brew, smell again. Does it remind you of toast, orange peel, fresh flowers or something else?',
        ),
        paragraph(
          'Then, feel',
          'When comfortable to sip, notice the weight of the coffee. Does it move like tea or coat your tongue like milk? That feeling is called body.',
        ),
        paragraph(
          'Wait for the finish',
          'After swallowing, take a breath. What lingers? A bright fruit note, a dry sensation or a gentle sweetness? Try another sip after a few minutes.',
        ),
        { type: 'interactive', content: { type: 'wheel', data: {} } },
      ],
    },
  },
  {
    id: 6,
    unlocked: true,
    title: 'Dial in the grind',
    subject: 'beans',
    description: 'Use a controlled comparison to tune your next brew.',
    question: 'A pour-over runs fast and tastes thin. What would you try first?',
    answer:
      'Try grinding a little finer. More surface is exposed, and the water may take longer to pass through the bed.',
    exercise:
      'Brew twice. Move the grinder one small step between cups and keep the dose, water and pouring pattern steady. Record the drain time and which cup you prefer.',
    practice: ['Try a cone pour-over', '/recipes/v60-pour-over'],
    content: {
      sections: [
        paragraph(
          'Pick a starting point',
          'A grinder number belongs to that grinder. Use the texture of the grounds as your first clue, then let taste guide you.',
        ),
        paragraph(
          'Change one thing',
          'If a slow brew tastes dry and harsh, try a slightly coarser grind. If a fast brew tastes thin and sour, try finer. If both bitter and sour show up, check for uneven wetting.',
        ),
        paragraph(
          'Keep the good cup',
          'Write down the bean, dose, grind setting, water weight, temperature, time and one taste note. When you open a new bag, start from that record.',
        ),
      ],
    },
  },
];
export const getLevel = (id: number) => levels.find((level) => level.id === id);
export const getTotalLevels = () => levels.length;
