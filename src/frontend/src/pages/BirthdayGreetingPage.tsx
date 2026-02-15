import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowRight, Music, ExternalLink } from 'lucide-react';
import { birthdayLetter } from '../content/birthdayLetter';
import { songContent } from '../content/songContent';

export default function BirthdayGreetingPage() {
  const navigate = useNavigate();

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8 md:py-12">
      {/* Hero Section */}
      <div className="relative mb-12 rounded-3xl overflow-hidden shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/assets/generated/tulips-hero.dim_1920x1080.png)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-rose-950/60 via-rose-900/70 to-rose-950/80 dark:from-rose-950/80 dark:via-rose-900/85 dark:to-rose-950/90" />
        
        <div className="relative z-10 px-6 py-16 md:px-12 md:py-24 text-center">
          <div className="inline-block mb-6">
            <img 
              src="/assets/generated/tulip-sticker.dim_256x256.png" 
              alt="Tulip decoration"
              className="w-20 h-20 md:w-28 md:h-28 drop-shadow-2xl animate-pulse"
            />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg tracking-tight">
            Happy Birthday! 🎉
          </h1>
          <p className="text-lg md:text-xl text-rose-100 drop-shadow-md max-w-2xl mx-auto">
            A special message crafted with love
          </p>
        </div>
      </div>

      {/* Birthday Letter Card */}
      <Card className="mb-8 shadow-xl border-rose-200 dark:border-rose-900/50 bg-gradient-to-br from-white via-rose-50/30 to-white dark:from-card dark:via-rose-950/20 dark:to-card">
        <CardHeader className="pb-4">
          <CardTitle className="text-2xl md:text-3xl text-center text-rose-900 dark:text-rose-100 font-serif">
            A Message From The Heart
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-rose dark:prose-invert max-w-none">
            <p className="text-base md:text-lg leading-relaxed whitespace-pre-wrap text-center font-medium text-foreground/90">
              {birthdayLetter}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Song Section */}
      <Card className="mb-10 shadow-xl border-rose-200 dark:border-rose-900/50 bg-gradient-to-br from-rose-50 via-white to-rose-50 dark:from-rose-950/30 dark:via-card dark:to-rose-950/30">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl md:text-2xl flex items-center justify-center gap-2 text-rose-900 dark:text-rose-100">
            <Music className="w-6 h-6" />
            A Song For You
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <a
              href={songContent.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-rose-600 hover:bg-rose-700 dark:bg-rose-700 dark:hover:bg-rose-600 text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
            >
              <Music className="w-5 h-5" />
              {songContent.songName}
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <Separator className="my-6 bg-rose-200 dark:bg-rose-800" />

          <div className="space-y-3 text-center">
            <p className="text-lg md:text-xl italic text-rose-800 dark:text-rose-200 font-serif">
              "{songContent.lyricLine1}"
            </p>
            <p className="text-lg md:text-xl italic text-rose-800 dark:text-rose-200 font-serif">
              "{songContent.lyricLine2}"
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Navigation to Poll */}
      <div className="text-center">
        <Button
          onClick={() => navigate({ to: '/poll' })}
          size="lg"
          className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-700 dark:hover:bg-rose-600 text-white shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95 px-8 py-6 text-lg rounded-full"
        >
          Continue to Next Page
          <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
