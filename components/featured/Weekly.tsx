'use client';
import type { FeaturedBrew } from '@/lib/types';

import { Hero } from '@/components/shared/Hero';
import { FeaturedBrewCard } from '@/components/featured/FeaturedBrewCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function Weekly({ currentBrew, previousBrews }: { currentBrew: FeaturedBrew; previousBrews: FeaturedBrew[] }) {



  return (
    <div className="min-h-screen">
      <Hero
        title="Brew of the Week"
        description="Discover our curated weekly selection — a special coffee paired with the perfect brewing method and tasting guidance."
      />

      <div className="container mx-auto px-4 py-16">
        {/* Current featured brew */}
        <FeaturedBrewCard featuredBrew={currentBrew} />

        {/* Previous brews */}
        {previousBrews.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-coffee-dark">Previous Picks</h2>
                <p className="text-muted-foreground">Explore past featured brews</p>
              </div>
              <Button variant="ghost" asChild>
                <Link href="/recommendations">
                  View All Coffees <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {previousBrews.map((brew, index) => (
                <motion.div
                  key={brew.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <FeaturedBrewCard featuredBrew={brew} variant="compact" />
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* How it works */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16"
        >
          <Card>
            <CardHeader>
              <CardTitle>How Brew of the Week Works</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4 text-amber-600 font-bold">
                    1
                  </div>
                  <h4 className="font-medium text-coffee-dark mb-2">Weekly Curation</h4>
                  <p className="text-sm text-muted-foreground">
                    Every week, we select a special coffee that deserves the spotlight based on seasonality, origin, and exceptional quality.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4 text-amber-600 font-bold">
                    2
                  </div>
                  <h4 className="font-medium text-coffee-dark mb-2">Perfect Pairing</h4>
                  <p className="text-sm text-muted-foreground">
                    We match each coffee with the ideal brewing method and provide detailed tasting notes so you know what to expect.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4 text-amber-600 font-bold">
                    3
                  </div>
                  <h4 className="font-medium text-coffee-dark mb-2">Complete Experience</h4>
                  <p className="text-sm text-muted-foreground">
                    From food pairings to brewing tips, we give you everything needed to make the most of each featured coffee.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.section>
      </div>
    </div>
  );
}
