import { Heart, CloudRain } from 'lucide-react';

interface PollOutcomeProps {
  answer: 'yes' | 'no';
}

export default function PollOutcome({ answer }: PollOutcomeProps) {
  if (answer === 'yes') {
    return (
      <div className="text-center space-y-4 py-8 animate-in fade-in zoom-in duration-500">
        <div className="flex justify-center">
          <Heart className="w-20 h-20 text-rose-500 fill-rose-500 animate-pulse" />
        </div>
        <h3 className="text-3xl md:text-4xl font-bold text-rose-700 dark:text-rose-300">
          Yay! 🎉
        </h3>
        <p className="text-xl md:text-2xl text-rose-600 dark:text-rose-400 font-semibold">
          I'm so happy you liked it!
        </p>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Your happiness means the world to me. May this day bring you endless joy and beautiful memories! 🌹
        </p>
      </div>
    );
  }

  return (
    <div className="text-center space-y-4 py-8 animate-in fade-in zoom-in duration-500">
      <div className="flex justify-center">
        <CloudRain className="w-20 h-20 text-slate-500 dark:text-slate-400" />
      </div>
      <h3 className="text-3xl md:text-4xl font-bold text-slate-700 dark:text-slate-300">
        Oh no... 💔
      </h3>
      <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 font-semibold">
        I'm sorry it wasn't what you hoped for
      </p>
      <p className="text-lg text-muted-foreground max-w-md mx-auto">
        But please know that you're still incredibly special and loved. I hope your day gets better! 🌧️
      </p>
    </div>
  );
}
