import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import CelebrationEffect from '../components/effects/CelebrationEffect';
import SadEffect from '../components/effects/SadEffect';
import PollOutcome from '../components/PollOutcome';

type Answer = 'yes' | 'no' | null;

export default function PollPage() {
  const navigate = useNavigate();
  const [selectedAnswer, setSelectedAnswer] = useState<Answer>(null);

  const handleAnswer = (answer: 'yes' | 'no') => {
    setSelectedAnswer(answer);
  };

  const handleReset = () => {
    setSelectedAnswer(null);
  };

  return (
    <div className="container max-w-3xl mx-auto px-4 py-8 md:py-12 min-h-[80vh] flex flex-col justify-center">
      {/* Effects */}
      {selectedAnswer === 'yes' && <CelebrationEffect />}
      {selectedAnswer === 'no' && <SadEffect />}

      {/* Back Button */}
      <div className="mb-6">
        <Button
          onClick={() => navigate({ to: '/' })}
          variant="ghost"
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 w-4 h-4" />
          Back to Birthday Message
        </Button>
      </div>

      {/* Poll Card */}
      <Card className="shadow-2xl border-rose-200 dark:border-rose-900/50 bg-gradient-to-br from-white via-rose-50/30 to-white dark:from-card dark:via-rose-950/20 dark:to-card">
        <CardHeader className="pb-6">
          <CardTitle className="text-3xl md:text-4xl text-center text-rose-900 dark:text-rose-100 font-bold">
            ARE YOU LIKE THIS
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!selectedAnswer ? (
            <div className="space-y-6">
              <p className="text-center text-lg text-muted-foreground mb-8">
                Please choose your answer:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  onClick={() => handleAnswer('yes')}
                  size="lg"
                  className="h-24 text-2xl font-bold bg-rose-600 hover:bg-rose-700 dark:bg-rose-700 dark:hover:bg-rose-600 text-white shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95 rounded-2xl"
                >
                  Yes ✓
                </Button>
                <Button
                  onClick={() => handleAnswer('no')}
                  size="lg"
                  variant="outline"
                  className="h-24 text-2xl font-bold border-2 border-rose-300 dark:border-rose-700 hover:bg-rose-100 dark:hover:bg-rose-950/50 text-rose-900 dark:text-rose-100 shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95 rounded-2xl"
                >
                  No ✗
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <PollOutcome answer={selectedAnswer} />
              <div className="text-center pt-4">
                <Button
                  onClick={handleReset}
                  variant="outline"
                  size="lg"
                  className="border-rose-300 dark:border-rose-700 hover:bg-rose-100 dark:hover:bg-rose-950/50 text-rose-900 dark:text-rose-100 rounded-full px-8"
                >
                  <RotateCcw className="mr-2 w-5 h-5" />
                  Try Again
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Decorative Tulip */}
      <div className="mt-8 text-center">
        <img 
          src="/assets/generated/tulip-sticker.dim_256x256.png" 
          alt="Tulip decoration"
          className="w-16 h-16 mx-auto opacity-50 dark:opacity-30"
        />
      </div>
    </div>
  );
}
