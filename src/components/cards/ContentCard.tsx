
import type React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import RatingStars from '@/components/common/RatingStars';
import { cn } from '@/lib/utils';

export interface ContentCardProps {
  id: string | number;
  title: string;
  description: string;
  imageUrl: string;
  rating?: number; // e.g. 8.5
  maxRating?: number; // e.g. 10
  type: 'movie' | 'anime' | 'manga' | 'soundtrack';
  imageHint?: string;
}

const ContentCard: React.FC<ContentCardProps> = ({ id, title, description, imageUrl, rating, maxRating = 10, type, imageHint }) => {
  
  let typeLabel = type;
  if (type === 'movie') typeLabel = 'فیلم' as any; 
  if (type === 'anime') typeLabel = 'ئەنیمێ' as any;
  if (type === 'manga') typeLabel = 'مانگا' as any;
  if (type === 'soundtrack') typeLabel = 'مۆسیقا' as any;
  
  return (
    <Link href={`/${type}/${id.toString()}`} passHref legacyBehavior>
      <a className="block group h-full"> {/* Added h-full for consistent height if parent is flex/grid */}
        <Card className="bg-secondary border-border/50 shadow-xl overflow-hidden transform transition-all duration-300 ease-out hover:shadow-primary/30 hover:border-primary/70 hover:-translate-y-1.5 hover:scale-[1.03] hover:z-10 h-full flex flex-col rounded-lg">
          <CardHeader className="p-0 relative">
            <div className="aspect-[2/3] overflow-hidden rounded-t-lg"> {/* Added rounded-t-lg */}
              <Image
                src={imageUrl}
                alt={title}
                width={300}
                height={450}
                className="object-cover w-full h-full transform transition-transform duration-500 ease-out group-hover:scale-110"
                data-ai-hint={imageHint || type}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-lg" />
            <div className="absolute top-2 right-2 p-1.5 bg-primary/90 text-primary-foreground text-xs font-semibold rounded-sm uppercase tracking-wider shadow-md">
              {typeLabel}
            </div>
          </CardHeader>
          <CardContent className="p-4 flex-grow"> {/* flex-grow to push footer down */}
            <CardTitle className="font-headline text-xl leading-tight mb-1 truncate group-hover:text-primary transition-colors">
              {title}
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground h-10 overflow-hidden line-clamp-2 mb-2">
              {description}
            </CardDescription>
          </CardContent>
          {rating !== undefined && (
            <CardFooter className="p-4 pt-0 mt-auto"> {/* mt-auto to push to bottom */}
              <RatingStars rating={rating} maxRating={maxRating} starSize={16} />
            </CardFooter>
          )}
           <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary transition-all duration-300 ease-out rounded-lg pointer-events-none" />
        </Card>
      </a>
    </Link>
  );
};

export default ContentCard;

    
