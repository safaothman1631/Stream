
'use client';
import type React from 'react';
import { useEffect, useState } from 'react';
import Logo from './Logo';

interface LoadingScreenProps {
  onLoaded: () => void;
  minDuration?: number; // Minimum time the loading screen should be visible (in ms)
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onLoaded, minDuration = 1500 }) => {
  const [startTime] = useState(Date.now());

  useEffect(() => {
    const elapsedTime = Date.now() - startTime;
    const remainingTime = Math.max(0, minDuration - elapsedTime);

    const timer = setTimeout(() => {
      onLoaded();
    }, remainingTime);

    return () => clearTimeout(timer);
  }, [onLoaded, minDuration, startTime]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-500 ease-out">
      <div className="text-center">
        <Logo />
        <div className="mt-8">
          <div className="popcorn-kernel"></div>
          <div className="popcorn-kernel"></div>
          <div className="popcorn-kernel"></div>
        </div>
        <p className="mt-4 text-lg text-muted-foreground font-headline tracking-wider">بارکردنی StreamVerse...</p>
      </div>
    </div>
  );
};

export default LoadingScreen;

    
