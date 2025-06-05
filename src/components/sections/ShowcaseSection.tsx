
'use client';
import type React from 'react';
import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import ContentCard, { type ContentCardProps } from '@/components/cards/ContentCard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { suggestTrendingContent, type SuggestTrendingContentInput, type SuggestTrendingContentOutput } from '@/ai/flows/suggest-trending-content';
import { useToast } from "@/hooks/use-toast";
import { cn } from '@/lib/utils';

interface ShowcaseSectionProps {
  id: string;
  title: string;
  initialContentType: SuggestTrendingContentInput['contentType'];
  initialItems?: ContentCardProps[];
}

const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({ id, title, initialContentType, initialItems = [] }) => {
  const searchParams = useSearchParams();

  const [items, setItems] = useState<ContentCardProps[]>(initialItems);
  const [currentContentType, setCurrentContentType] = useState<SuggestTrendingContentInput['contentType']>(initialContentType);
  const [currentGenre, setCurrentGenre] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const hasMounted = useRef(false);

  useEffect(() => {
    const genreFromUrl = searchParams.get('genre');
    // console.log(`ShowcaseSection: URL genre param: ${genreFromUrl}`);
    if (genreFromUrl !== currentGenre) {
      setCurrentGenre(genreFromUrl);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const fetchContent = async (type: SuggestTrendingContentInput['contentType'], genre?: string | null) => {
    setIsLoading(true);
    console.log(`ShowcaseSection: Initiating fetchContent for type: "${type}", genre: "${genre || 'none'}"`);
    try {
      const result: SuggestTrendingContentOutput = await suggestTrendingContent({
        contentType: type,
        numberOfSuggestions: 6,
        genre: genre || undefined,
      });

      if (result.suggestions && result.suggestions.length > 0) {
        const newItems = result.suggestions.map((suggestion, idx) => {
          const titleWords = suggestion.title.split(" ");
          const hintKeywords = titleWords.slice(0, 2).join(" ").toLowerCase();
          return {
            id: `${type}-${genre || 'all'}-${idx}-${Date.now()}`, // Ensure unique key for re-renders
            title: suggestion.title,
            description: suggestion.description,
            imageUrl: `https://placehold.co/300x450.png`, // Always use placeholder
            type: type,
            rating: Math.round((Math.random() * 4 + 6)*10)/10,
            imageHint: hintKeywords || type, // Use keywords from title for hint
          };
        });
        setItems(newItems);
        // console.log(`ShowcaseSection: Successfully fetched and set ${newItems.length} items for type: "${type}", genre: "${genre || 'none'}"`);
      } else {
        // console.log(`ShowcaseSection: No suggestions returned for type: "${type}", genre: "${genre || 'none'}"`);
        setItems([]);
      }
    } catch (error) {
      console.error(`ShowcaseSection: Failed to fetch trending content for type: "${type}", genre: "${genre || 'none'}"`, error);
      
      let descriptionToast = `هەڵەیەک ڕوویدا لەکاتی بارکردنی ناوەڕۆک بۆ جۆری "${type}"`;
      if (genre) {
        descriptionToast += ` و چەشنی "${genre}"`;
      }
      descriptionToast += ". تکایە دواتر هەوڵبدەرەوە.";

      if (error instanceof Error && error.message.includes("503")) {
         descriptionToast = `سێرڤەری AI کاتییەن بەردەست نییە (کۆدی هەڵە: 503). وا دیارە بارگاوییە یان کێشەیەکی کاتی هەیە. تکایە دواتر هەوڵبدەرەوە.`;
      } else if (error instanceof Error && error.message.toLowerCase().includes("model is overloaded")) {
         descriptionToast = `مۆدێلی AI لە ئێستادا بارگاوییە. تکایە دواتر هەوڵبدەرەوە.`;
      }


      toast({
        title: "هەڵە لە بارکردنی ناوەڕۆک",
        description: descriptionToast,
        variant: "destructive",
      });
      
      const fallbackGenre = genre || 'fallback';
      const placeholderItems = Array(3).fill(null).map((_, idx) => ({
          id: `placeholder-${type}-${fallbackGenre}-${idx}`,
          title: `${type === 'movie' ? 'فیلمی نموونە' : 'ئەنیمێی نموونە'} (${fallbackGenre} ${idx + 1})`,
          description: `وصف نموونەیی بۆ ناوەڕۆکی کاتی.`,
          imageUrl: `https://placehold.co/300x450.png`,
          type: type,
          rating: Math.round((Math.random() * 3 + 5) *10)/10,
          imageHint: `${type} ${fallbackGenre} placeholder ${idx+1}`,
      }));
      setItems(placeholderItems);
    } finally {
      setIsLoading(false);
      // console.log(`ShowcaseSection: fetchContent finished for type: "${type}", genre: "${genre || 'none'}"`);
    }
  };

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      const initialGenreFromUrl = searchParams.get('genre');
      if (initialItems.length > 0 && currentContentType === initialContentType && !initialGenreFromUrl) {
        // console.log("ShowcaseSection: Displaying initial items on first mount (no genre in URL).");
        setItems(initialItems);
        setIsLoading(false); 
        return;
      } else if (initialGenreFromUrl) {
        //  console.log(`ShowcaseSection: Initial mount with genre from URL: ${initialGenreFromUrl}. Fetching...`);
         setCurrentGenre(initialGenreFromUrl); 
         fetchContent(currentContentType, initialGenreFromUrl);
         return;
      }
    }
    // console.log(`ShowcaseSection: useEffect[currentContentType, currentGenre] triggered. Fetching... ContentType: ${currentContentType}, Genre: ${currentGenre}`);
    fetchContent(currentContentType, currentGenre);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentContentType, currentGenre]);


  const handleContentTypeChange = (newType: SuggestTrendingContentInput['contentType']) => {
    // console.log(`ShowcaseSection: Content type changed to: ${newType}. Current genre: ${currentGenre}`);
    setCurrentContentType(newType);
  };

  useEffect(() => {
    const cards = document.querySelectorAll(`#${id} .showcase-card`);
    cards.forEach((card, index) => {
      (card as HTMLElement).style.animationDelay = `${index * 100}ms`;
    });
  }, [items, id]);


  return (
    <section id={id} className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 md:mb-12">
          <h2 className="font-headline text-4xl md:text-5xl text-foreground mb-4 md:mb-0">{title}</h2>
          <div className="flex items-center gap-4">
            <Select value={currentContentType} onValueChange={handleContentTypeChange}>
              <SelectTrigger className="w-[180px] bg-secondary border-border/50">
                <SelectValue placeholder="جۆر هەڵبژێرە" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="movie">فیلم</SelectItem>
                <SelectItem value="anime">ئەنیمێ</SelectItem>
              </SelectContent>
            </Select>
            <Button
              onClick={() => fetchContent(currentContentType, currentGenre)}
              disabled={isLoading}
              variant="outline"
              className="hidden sm:flex"
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              نوێکردنەوە
            </Button>
          </div>
        </div>

        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 md:gap-8">
            {Array(6).fill(null).map((_, index) => (
              <Card key={`skeleton-${index}`} className="bg-secondary border-border/50 shadow-xl animate-pulse">
                <div className="aspect-[2/3] bg-muted rounded-t-lg"></div>
                <CardContent className="p-4">
                  <div className="h-6 bg-muted rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-muted rounded w-full mb-1"></div>
                  <div className="h-4 bg-muted rounded w-5/6 mb-3"></div>
                  <div className="h-5 bg-muted rounded w-1/2"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {!isLoading && items.length === 0 && (
             <div className="text-center py-10">
                <p className="text-muted-foreground text-lg">
                  هیچ ناوەڕۆکێک بۆ جۆری "{currentContentType}" {currentGenre ? ` و چەشنی "${currentGenre}"` : ''} نەدۆزرایەوە.
                </p>
                <Button onClick={() => fetchContent(currentContentType, currentGenre)} className="mt-4">هەوڵبدەرەوە</Button>
            </div>
        )}

        {!isLoading && items.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 md:gap-8">
            {items.map((item, index) => (
              <div key={item.id || index} className="showcase-card stagger-fade-in">
                <ContentCard {...item} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ShowcaseSection;

