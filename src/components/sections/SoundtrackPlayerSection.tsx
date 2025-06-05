
'use client';
import type React from 'react';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Play, Pause, SkipForward, SkipBack, Disc3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

const soundtracks = [
  { id: 1, title: "Epic Battle Theme", artist: "Sound Wizards", duration: "3:45", cover: "https://placehold.co/300x300.png", imageHint: "album cover" },
  { id: 2, title: "Mystic Forest Ambience", artist: "Nature Sounds", duration: "5:12", cover: "https://placehold.co/300x300.png", imageHint: "album art" },
  { id: 3, title: "Cyberpunk City Pulse", artist: "Synthwave Masters", duration: "4:20", cover: "https://placehold.co/300x300.png", imageHint: "music artwork" },
];

const SoundwaveBar: React.FC<{ delay: string }> = ({ delay }) => (
  <div
    className="w-1 h-full bg-[#00FFA3] rounded transform origin-bottom"
    style={{ animation: `soundwave-bar 1.2s ease-in-out infinite ${delay}` }}
  />
);

const SoundtrackPlayerSection: React.FC = () => {
  const [currentTrack, setCurrentTrack] = useState(soundtracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // 0 to 100

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            // Simulate track end, move to next or stop
            setIsPlaying(false);
            return 0;
          }
          return prev + 1; // Simulate progress
        });
      }, 200); // Adjust for realistic progress
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying && progress >=100) setProgress(0); // Reset if starting a finished track
  };
  
  const handleSkip = (direction: 'next' | 'prev') => {
    const currentIndex = soundtracks.findIndex(track => track.id === currentTrack.id);
    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % soundtracks.length;
    } else {
      nextIndex = (currentIndex - 1 + soundtracks.length) % soundtracks.length;
    }
    setCurrentTrack(soundtracks[nextIndex]);
    setProgress(0);
    setIsPlaying(true); // Optionally auto-play next/prev
  };


  return (
    <section id="soundtracks" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="font-headline text-4xl md:text-5xl text-foreground">وەحشی مۆسیقا</h2>
          <p className="text-lg text-foreground/80 mt-2">خۆت بۆناو نمرە ناسراوەکان و مۆسیقای بەرز بکەوە.</p>
        </div>

        <div className="max-w-2xl mx-auto bg-background p-6 md:p-8 rounded-xl shadow-2xl">
          <div className="flex flex-col sm:flex-row items-center gap-6 mb-6">
            <div className={cn("relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden shadow-lg", isPlaying && "animate-vinyl-spin")}>
              <Image src={currentTrack.cover} alt={currentTrack.title} layout="fill" objectFit="cover" className="rounded-full" data-ai-hint={currentTrack.imageHint} />
              <div className="absolute inset-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-background rounded-full border-2 border-muted"></div>
            </div>
            <div className="text-center sm:text-left flex-1">
              <h3 className="font-headline text-2xl text-primary truncate">{currentTrack.title}</h3>
              <p className="text-muted-foreground">{currentTrack.artist}</p>
              {/* Soundwave Visualizer */}
              <div className="h-10 w-full flex items-end justify-center sm:justify-start gap-1 mt-3">
                {[...Array(20)].map((_, i) => (
                  <SoundwaveBar key={i} delay={`${i * 0.05}s`} />
                ))}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
            <span>{new Date(progress * 2000).toISOString().substr(14, 5)}</span> {/* Approximate time */}
            <Slider
              value={[progress]}
              max={100}
              step={1}
              onValueChange={(value) => setProgress(value[0])}
              className="flex-1"
            />
            <span>{currentTrack.duration}</span>
          </div>
          
          {/* Controls */}
          <div className="flex justify-center items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => handleSkip('prev')} aria-label="گۆرانی پێشوو">
              <SkipBack className="h-6 w-6 text-foreground/80 hover:text-primary" />
            </Button>
            <Button variant="default" size="icon" className="bg-primary hover:bg-primary/80 w-14 h-14 rounded-full" onClick={togglePlay} aria-label={isPlaying ? "وەستان" : "لێدان"}>
              {isPlaying ? <Pause className="h-7 w-7" /> : <Play className="h-7 w-7" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={() => handleSkip('next')} aria-label="گۆرانی دواتر">
              <SkipForward className="h-6 w-6 text-foreground/80 hover:text-primary" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SoundtrackPlayerSection;

    
