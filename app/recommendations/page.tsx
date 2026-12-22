import Link from 'next/link';
import {
  getBeginnerRecommendations,
  getRecommendationsByRoast,
} from '@/lib/content/recommendations';
import { Hero } from '@/components/shared/Hero';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const groups = ['beginner', 'light', 'medium', 'dark'] as const;
const methods = {
  light: 'v60-pour-over',
  medium: 'beginner-drip',
  'medium-dark': 'french-press',
  dark: 'french-press',
};
export const metadata = {
  title: 'Roast guide | Coffee Academy',
  description:
    'Compare flavor descriptions for different roasts and choose a brewing method to try at home.',
};

export default function RecommendationsPage() {
  return (
    <main>
      <Hero
        title="Find a roast"
        subject="beans"
        label="Buying beans"
        description="Use these bags as examples when you shop. Look for a roast and flavor you enjoy. Even nearby farms can produce very different cups."
      />
      <div className="brew-shell index-page">
        <Tabs defaultValue="beginner">
          <TabsList className="roast-tabs" aria-label="Roast level">
            {groups.map((group) => (
              <TabsTrigger value={group} key={group}>
                {group === 'beginner'
                  ? 'Beginner'
                  : group[0].toUpperCase() + group.slice(1) + ' Roast'}
              </TabsTrigger>
            ))}
          </TabsList>
          {groups.map((group) => (
            <TabsContent key={group} value={group}>
              <ul className="print-grid">
                {(group === 'beginner'
                  ? getBeginnerRecommendations()
                  : getRecommendationsByRoast(group)
                ).map((coffee) => (
                  <li key={coffee.id}>
                    <Link href={'/recipes/' + methods[coffee.roast]} prefetch={false}>
                      <div className="roast-sample" aria-hidden="true">
                        <svg viewBox="0 0 200 92">
                          {['light', 'medium', 'dark'].map((roast, i) => (
                            <g key={roast} transform={`translate(${42 + i * 58} 44) rotate(27)`}>
                              <ellipse
                                rx="20"
                                ry="29"
                                fill={['#be763b', '#854126', '#48281d'][i]}
                                stroke="#381f15"
                                strokeWidth="2"
                              />
                              <path
                                d="M0-27C-18-7 20 6 0 27"
                                fill="none"
                                stroke="#edba7e"
                                strokeWidth="3"
                              />
                              {coffee.roast === roast && (
                                <ellipse
                                  rx="25"
                                  ry="36"
                                  fill="none"
                                  stroke="var(--pine)"
                                  strokeWidth="3"
                                />
                              )}
                            </g>
                          ))}
                        </svg>
                      </div>
                      <span className="brew-tag">
                        {coffee.roast} roast · {coffee.body} body
                      </span>
                      <h2>{coffee.name}</h2>
                      <p>{coffee.flavorProfile.join(' · ')}</p>
                      <span>Try a recipe →</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </main>
  );
}
