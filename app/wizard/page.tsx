import Wizard from '@/components/wizard/Wizard';
import { getRecipe } from '@/lib/content/recipes';

const picks = ['v60-pour-over', 'french-press', 'aeropress', 'cold-brew', 'espresso', 'iced-latte'];

export default function WizardPage() {
  return <Wizard allRecipes={picks.map(id => getRecipe(id)!)} />;
}
