
'use client';
import type React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui/card'; // Card was used implicitly, ensure it's imported if needed for styling context, though here it's more of a container
import { cn } from '@/lib/utils';

interface MangaItem {
  id: number;
  title: string;
  frontCover: string;
  backCover?: string; 
  description: string;
  imageHint?: string; 
}

const mangaData: MangaItem[] = [
  { id: 1, title: "Epic Adventure Vol. 1", frontCover: "https://placehold.co/300x450.png", backCover: "https://placehold.co/300x450.png", description: "A thrilling journey begins into uncharted territories, full of mystery and ancient powers.", imageHint: "adventure manga" },
  { id: 2, title: "Cyber Samurai Tales", frontCover: "https://placehold.co/300x450.png", backCover: "https://placehold.co/300x450.png", description: "Neon-lit streets and sharp katanas define this tale of honor and rebellion in a dystopian future.", imageHint: "cyberpunk manga" },
  { id: 3, title: "Mystic Scroll Chronicles", frontCover: "https://placehold.co/300x450.png", backCover: "https://placehold.co/300x450.png", description: "Unravel ancient secrets and forbidden magic as heroes rise to challenge a looming darkness.", imageHint: "fantasy manga" },
];

const MangaCard: React.FC<{ item: MangaItem }> = ({ item }) => {
  return (
    <Link href={`/manga/${item.id.toString()}`} passHref legacyBehavior>
      <a className="block group perspective [perspective:1000px]">
        <div /* Changed Card to div to avoid nesting Card for styling simplicity here, link provides Card-like structure */
          className="relative w-full aspect-[2/3] transition-transform duration-700 ease-in-out transform-style-preserve-3d group-hover:rotate-y-180 rounded-lg shadow-xl hover:shadow-primary/40">
          {/* Front of the card */}
          <div className="absolute inset-0 w-full h-full manga-page manga-page-front bg-secondary overflow-hidden rounded-lg border-2 border-border/50 group-hover:border-primary/70 transition-colors duration-300">
            <Image src={item.frontCover} alt={`${item.title} ڕووپۆش`} layout="fill" objectFit="cover" data-ai-hint={item.imageHint || 'manga cover'} className="rounded-lg"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent rounded-lg"/>
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <h3 className="font-headline text-lg text-foreground truncate group-hover:text-primary transition-colors">{item.title}</h3>
            </div>
          </div>
          {/* Back of the card */}
          <div className="absolute inset-0 w-full h-full manga-page manga-page-back bg-background overflow-hidden rounded-lg border-2 border-primary flex flex-col justify-center items-center p-4 text-center">
            <Image src={item.backCover || item.frontCover} alt={`${item.title} وێنەی پشت`} layout="fill" objectFit="cover" className="opacity-10 rounded-lg" data-ai-hint={item.imageHint || 'manga art'} />
            <div className="relative z-10 p-2">
              <h3 className="font-headline text-xl text-primary mb-2">{item.title}</h3>
              <p className="text-xs text-foreground/80 line-clamp-5 mb-4">{item.description}</p>
              <span className="inline-block text-sm bg-primary text-primary-foreground px-4 py-2 rounded-md font-semibold shadow-lg hover:bg-primary/80 transition-colors">
                بینینی وردەکاری
              </span>
            </div>
          </div>
        </div>
      </a>
    </Link>
  );
};


const MangaSection: React.FC = () => {
  return (
    <section id="manga" className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-b from-background to-secondary/30">
      <div className="absolute inset-0 z-[-1] opacity-[0.02]">
        <div className="absolute inset-0 bg-repeat" style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            hsl(var(--primary)),
            hsl(var(--primary)) 20px,
            hsl(var(--foreground)) 20px,
            hsl(var(--foreground)) 40px
          )`,
        }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="font-headline text-4xl md:text-5xl lg:text-6xl text-primary">گەردوونی مانگا و کۆمیک</h2>
          <p className="text-lg md:text-xl text-foreground/80 mt-3 max-w-2xl mx-auto">بگەڕێ بە ناو چیرۆکە سەرنجڕاکێشەکان و هونەری سەرسووکهێنەر لە جیهانە جیاوازەکان.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
          {mangaData.map((item, index) => (
             <div key={item.id} className="stagger-fade-in" style={{ animationDelay: `${index * 120}ms` }}>
                <MangaCard item={item} />
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MangaSection;

    
