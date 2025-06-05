
import type React from 'react';
import AnimatedText from '@/components/common/AnimatedText';
import PulsingButton from '@/components/common/PulsingButton';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden animated-gradient-bg">
      <div className="absolute inset-0 bg-black/30"></div> {/* Overlay for better text readability */}
      <div className="relative z-10 p-4 container mx-auto">
        <AnimatedText
          text="فیلمی بێسنوور، کات بەسەربردنی بێکۆتایی."
          as="h1"
          className="font-headline text-5xl md:text-7xl lg:text-8xl text-foreground mb-6 drop-shadow-lg"
          speed={70}
        />
        <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 drop-shadow-md">
          بەرنامەی داهاتووی دڵخوازەکەت بدۆزەوە. گەشت بکە لە گەردوونێکی فیلم و زنجیرە و مانگا و مۆسیقا.
        </p>
        <PulsingButton>
          ئێستا بگەڕێ
        </PulsingButton>
      </div>
    </section>
  );
};

export default HeroSection;

    
