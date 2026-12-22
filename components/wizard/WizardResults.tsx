'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Coffee,
  UtensilsCrossed,
  BookOpen,
  ChevronRight,
  Save,
  RotateCcw,
  Lightbulb,
} from 'lucide-react';
import Link from 'next/link';
import { WizardPreferences, CoffeeRecommendation, Recipe, Equipment } from '@/lib/types';
import { Shelf } from '@/components/brew/Shelf';
import { EquipmentCard } from '@/components/shared/EquipmentCard';
import { trackCTAClick } from '@/lib/utils/analytics';

interface WizardResultsProps {
  preferences: WizardPreferences;
  coffees: CoffeeRecommendation[];
  recipes: Recipe[];
  equipment: Equipment[];
  tips: string[];
  onReset: () => void;
  onSavePreferences?: () => void;
}

export function WizardResults({
  preferences,
  coffees,
  recipes,
  equipment,
  tips,
  onReset,
  onSavePreferences,
}: WizardResultsProps) {
  return (
    <div className="space-y-10">
      {/* Preference summary */}
      <div>
        <Card className="">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="text-amber-600">Your Preferences</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="bg-muted text-foreground">
                {preferences.experience} level
              </Badge>
              <Badge variant="secondary" className="bg-muted text-foreground">
                {preferences.intensity} intensity
              </Badge>
              <Badge variant="secondary" className="bg-muted text-foreground">
                {preferences.roastLevel} roast
              </Badge>
              <Badge variant="secondary" className="bg-muted text-foreground">
                {preferences.brewingTime} brew time
              </Badge>
              <Badge variant="secondary" className="bg-muted text-foreground">
                {preferences.caffeineLevel} caffeine
              </Badge>
              {preferences.flavorNotes.slice(0, 3).map((note) => (
                <Badge key={note} variant="outline" className="border-amber-300 text-amber-700">
                  {note}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Coffee Recommendations */}
      {coffees.length > 0 && (
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
              <Coffee className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-coffee-dark">Recommended Coffees</h3>
              <p className="text-sm text-coffee-medium/70">Beans that match your taste profile</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coffees.map((coffee) => (
              <div key={coffee.id}>
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{coffee.name}</CardTitle>
                        <CardDescription>{coffee.origin}</CardDescription>
                      </div>
                      <Badge
                        variant="secondary"
                        className={
                          coffee.roast === 'light'
                            ? 'bg-yellow-100 text-yellow-800'
                            : coffee.roast === 'medium'
                              ? 'bg-orange-100 text-orange-800'
                              : 'bg-amber-900 text-amber-100'
                        }
                      >
                        {coffee.roast}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{coffee.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {coffee.flavorProfile.map((flavor) => (
                        <Badge key={flavor} variant="outline" className="text-xs">
                          {flavor}
                        </Badge>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Acidity:</span>{' '}
                        <span className="font-medium capitalize">{coffee.acidity}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Body:</span>{' '}
                        <span className="font-medium capitalize">{coffee.body}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <Button variant="ghost" asChild>
              <Link
                href="/recommendations"
                onClick={() =>
                  trackCTAClick(
                    'View All Coffee Recommendations',
                    'wizard_results',
                    '/recommendations',
                  )
                }
              >
                View All Coffee Recommendations <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      )}

      {/* Brewing Recipes */}
      {recipes.length > 0 && (
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-coffee-dark">Recommended Recipes</h3>
              <p className="text-sm text-coffee-medium/70">
                Brewing methods suited to your preferences
              </p>
            </div>
          </div>
          <div className="brew-shell plan-shelf">
            <Shelf items={recipes} />
          </div>
          <div className="mt-4 text-center">
            <Button variant="ghost" asChild>
              <Link
                href="/recipes"
                onClick={() => trackCTAClick('Browse All Recipes', 'wizard_results', '/recipes')}
              >
                Browse All Recipes <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      )}

      {/* Equipment Recommendations */}
      {equipment.length > 0 && (
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-coffee-dark">Recommended Equipment</h3>
              <p className="text-sm text-coffee-medium/70">
                Gear that fits your budget and skill level
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {equipment.map((item, index) => (
              <EquipmentCard key={item.id} equipment={item} index={index} />
            ))}
          </div>
        </section>
      )}

      {/* Tips */}
      {tips.length > 0 && (
        <section>
          <Card className="">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Lightbulb className="w-5 h-5" />
                Tips for You
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-muted text-foreground text-sm flex items-center justify-center font-medium">
                      {index + 1}
                    </span>
                    <span className="text-foreground">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
        {onSavePreferences && (
          <Button onClick={onSavePreferences} className="">
            <Save className="mr-2 h-4 w-4" />
            Save My Preferences
          </Button>
        )}
        <Button variant="outline" onClick={onReset}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Start Over
        </Button>
        <Button variant="ghost" asChild>
          <Link
            href="/levels"
            onClick={() => trackCTAClick('Continue Learning', 'wizard_results', '/levels')}
          >
            Continue Learning <ChevronRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
