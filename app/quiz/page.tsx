'use client';

import { useState } from 'react';
import { Hero } from '@/components/shared/Hero';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ProgressBar } from '@/components/shared/ProgressBar';

import { Coffee } from 'lucide-react';
import Link from 'next/link';
import { tasteMatch } from '@/lib/content/taste';
import { trackQuizStart, trackQuizAnswer, trackQuizComplete } from '@/lib/utils/analytics';

interface QuizQuestion {
  id: string;
  question: string;
  options: Array<{ id: string; label: string; value: string }>;
}

const questions: QuizQuestion[] = [
  {
    id: '1',
    question: 'What flavors do you typically enjoy?',
    options: [
      { id: 'a', label: 'Fruity and bright', value: 'fruity' },
      { id: 'b', label: 'Chocolatey and nutty', value: 'chocolatey' },
      { id: 'c', label: 'Bold and earthy', value: 'earthy' },
      { id: 'd', label: 'Floral and delicate', value: 'floral' },
    ],
  },
  {
    id: '2',
    question: 'How strong do you like your coffee?',
    options: [
      { id: 'a', label: 'Light and mild', value: 'light' },
      { id: 'b', label: 'Medium and balanced', value: 'medium' },
      { id: 'c', label: 'Strong and bold', value: 'strong' },
    ],
  },
  {
    id: '3',
    question: 'What acidity level do you prefer?',
    options: [
      { id: 'a', label: 'Low - smooth and mellow', value: 'low' },
      { id: 'b', label: 'Medium - balanced', value: 'medium' },
      { id: 'c', label: 'High - bright and tangy', value: 'high' },
    ],
  },
  {
    id: '4',
    question: 'When do you usually drink coffee?',
    options: [
      { id: 'a', label: 'Morning', value: 'morning' },
      { id: 'b', label: 'Afternoon', value: 'afternoon' },
      { id: 'c', label: 'All day', value: 'allday' },
    ],
  },
  {
    id: '5',
    question: 'Do you add milk or sugar?',
    options: [
      { id: 'a', label: 'Black coffee only', value: 'black' },
      { id: 'b', label: 'Sometimes with milk', value: 'milk' },
      { id: 'c', label: 'Always with milk/sugar', value: 'sweet' },
    ],
  },
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (value: string) => {
    const question = questions[currentQuestion];
    if (currentQuestion === 0 && Object.keys(answers).length === 0) {
      trackQuizStart();
    }
    trackQuizAnswer(question.id, value, currentQuestion + 1);

    const newAnswers = { ...answers, [question.id]: value };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
      const result = tasteMatch(newAnswers);
      trackQuizComplete(result.profile);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
  };

  if (showResult) {
    const result = tasteMatch(answers);
    return (
      <main className="min-h-screen">
        <Hero
          title="Your taste match"
          subject="beans"
          description="A clear starting point based on the way you like to drink coffee."
        />

        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto">
            <Card className="hover-glow">
              <CardHeader>
                <CardTitle className="text-3xl flex items-center gap-3">
                  <Coffee className="h-8 w-8 text-coffee-gold" />
                  {result.profile}
                </CardTitle>
                <CardDescription className="text-lg">{result.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Try this next</h3>
                  <ul className="space-y-2">
                    {result.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-coffee-gold font-bold mt-1">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button asChild className="w-full">
                  <Link prefetch={false} href={'/recipes/' + result.recipe}>
                    Brew {result.method} →
                  </Link>
                </Button>
                <Button onClick={resetQuiz} variant="outline" className="w-full" size="lg">
                  Take Quiz Again
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <a href="/recommendations">View All Recommendations</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    );
  }

  const question = questions[currentQuestion];

  return (
    <main className="min-h-screen">
      <Hero
        title="Find your coffee taste"
        label="The taste quiz"
        subject="cup"
        description="Five questions about the flavors and textures you enjoy. Pick whichever sounds best today."
      />

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <ProgressBar current={currentQuestion + 1} total={questions.length} />

          <div key={currentQuestion} aria-live="polite">
            <Card className="mt-8 hover-glow">
              <CardHeader>
                <CardTitle className="text-2xl">{question.question}</CardTitle>
                <CardDescription>
                  Question {currentQuestion + 1} of {questions.length}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {question.options.map((option) => (
                  <Button
                    key={option.id}
                    onClick={() => handleAnswer(option.value)}
                    variant="outline"
                    className="w-full whitespace-normal justify-start h-auto py-4 text-left hover:bg-coffee-gold/10 hover:border-coffee-gold"
                  >
                    {option.label}
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
