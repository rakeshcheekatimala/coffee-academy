import Weekly from '@/components/featured/Weekly';
import { getCurrentFeaturedBrew, getPreviousFeaturedBrews } from '@/lib/content/featuredBrews';

export const revalidate = 3600;
export default function WeeklyPage() {
  return <Weekly currentBrew={getCurrentFeaturedBrew()} previousBrews={getPreviousFeaturedBrews(3)} />;
}
