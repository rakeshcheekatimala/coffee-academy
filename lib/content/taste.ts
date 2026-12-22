const profiles = {
  fruity: ['Juicy & bright', 'Try a bag with berry, plum or citrus notes.'],
  floral: ['Soft & floral', 'Look for notes of jasmine, tea or orange blossom.'],
  chocolatey: ['Warm & nutty', 'Look for a bag with cocoa, almond or caramel notes.'],
  earthy: ['Deep & earthy', 'Look for tasting notes of spice, cedar or dark cocoa.'],
};
const methods = {
  filter: ['v60-pour-over', 'a cone pour-over'],
  press: ['french-press', 'a French press'],
  espresso: ['espresso', 'a double espresso'],
  latte: ['basic-latte', 'a latte'],
  foam: ['cappuccino', 'a cappuccino'],
  kopi: ['kopi', 'kopi at home'],
};

export function tasteMatch(answers: Record<string, string>) {
  const [profile, description] =
    profiles[answers['1'] as keyof typeof profiles] ?? profiles.chocolatey;
  const strong = answers['2'] === 'strong';
  const mild = answers['2'] === 'light';
  const bright = answers['3'] === 'high';
  const milk = answers['5'];
  const [recipe, method] =
    milk === 'sweet'
      ? methods.kopi
      : milk === 'milk'
        ? strong
          ? methods.foam
          : methods.latte
        : strong
          ? methods.espresso
          : mild || bright
            ? methods.filter
            : methods.press;
  return {
    profile,
    description,
    recipe,
    method,
    recommendations: [
      bright
        ? 'Look for a lively, fruit-like acidity.'
        : answers['3'] === 'low'
          ? 'Ask for a mellow coffee with a soft finish.'
          : 'Try a medium roast with gentle acidity.',
      strong
        ? 'Keep the first sip concentrated.'
        : mild
          ? 'Try a splash of water if the cup feels too intense.'
          : 'Taste before adjusting the strength.',
      answers['4'] === 'morning'
        ? 'Set out your brewer the night before.'
        : answers['4'] === 'afternoon'
          ? 'Try a second sip after a few minutes of cooling.'
          : 'Make smaller batches so each cup is fresh.',
    ],
  };
}
