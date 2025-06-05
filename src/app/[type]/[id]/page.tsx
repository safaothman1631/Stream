
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import RatingStars from '@/components/common/RatingStars';

interface ContentDetail {
  id: string;
  type: 'movie' | 'anime' | 'manga' | 'soundtrack';
  title: string;
  description: string;
  longDescription?: string;
  imageUrl: string;
  imageHint?: string;
  rating?: number;
  releaseDate?: string;
  genre?: string[];
  director?: string;
  artist?: string;
  tracks?: { title: string; duration: string }[];
  chapters?: number;
  episodes?: number;
  status?: string;
}

const placeholderBaseUrl = 'https://placehold.co';

// --- Data Definitions ---
// You can add more items to these arrays to expand your content.

const moviesData: ContentDetail[] = [
  {
    id: 'movie-1', // Ensure this ID matches one from src/app/page.tsx initialMovies
    type: 'movie',
    title: 'Galaxy Quest: The Remastered Journey',
    description: "A cult classic space opera parody, now beautifully remastered.",
    longDescription: "The beloved interstellar parody, Galaxy Quest, returns! This remastered edition brings the hilarious and heartwarming tale of a group of typecast television actors to a new generation. Abducted by aliens who mistake their cancelled sci-fi series for historical documents, the crew of the NSEA Protector must live up to their on-screen personas to save a naive alien race from a ruthless villain. Experience enhanced visuals and sound in this definitive version.",
    imageUrl: `${placeholderBaseUrl}/600x900.png`,
    imageHint: 'sci-fi comedy movie poster',
    rating: 8.2,
    releaseDate: '2024-03-15',
    genre: ['Comedy', 'Sci-Fi', 'Adventure'],
    director: 'Dean Parisot (Conceptual)',
  },
  {
    id: 'movie-epic-adventure', // This is a new example movie
    type: 'movie',
    title: 'Chronoscape Paradox',
    description: "A thrilling journey through time with unexpected consequences.",
    longDescription: "When a brilliant but reckless physicist activates her experimental time-displacement device, she and her team are hurled into a chaotic tapestry of past and future. They must navigate treacherous historical periods and futuristic dystopias to find a way back, all while avoiding a temporal paradox that threatens to unravel reality itself. Twists and turns abound in this mind-bending sci-fi adventure.",
    imageUrl: `${placeholderBaseUrl}/600x900.png`,
    imageHint: 'time travel movie',
    rating: 8.9,
    releaseDate: '2024-08-20',
    genre: ['Sci-Fi', 'Thriller', 'Action'],
    director: 'Dr. Evelyn Reed (Fictional)',
  },
];

const animeData: ContentDetail[] = [
  {
    id: 'anime-saga-chronicle',
    type: 'anime',
    title: 'Anime Saga: Chronicle of the Azure Blade',
    description: "An epic animated adventure into a world of wonder, magic, and danger.",
    longDescription: "Dive deep into the world of 'Chronicle of the Azure Blade,' an anime series renowned for its complex characters, breathtaking animation, and a storyline that will keep you on the edge of your seat. Explore its rich cultural significance, delve into fan theories, and understand the intricate magic system that defines its universe. Follow Kaito, a young swordsman destined to wield the legendary Azure Blade, as he confronts ancient evils and forges unbreakable bonds.",
    imageUrl: `${placeholderBaseUrl}/600x900.png`,
    imageHint: 'fantasy anime art',
    rating: 9.1,
    releaseDate: '2024-01-15',
    genre: ['Fantasy', 'Action', 'Isekai', 'Adventure'],
    episodes: 24,
    status: 'Ongoing',
  },
];

const mangaData: ContentDetail[] = [
  {
    id: 'manga-legend-vol-1', // Corrected ID to match link if it exists
    type: 'manga',
    title: 'Manga Legend: The Silent Painter Vol. 1',
    description: "A beautifully illustrated story of art, passion, and hidden talent that unfolds with every page.",
    longDescription: "This first volume of 'The Silent Painter' introduces a gripping narrative with stunning artwork and compelling character development. Discover the inspirations behind the unique art style, the creator's journey into the world of manga, and the subtle details hidden within the panels that enrich this tale of a young, mute artist who communicates through breathtaking paintings that can alter reality.",
    imageUrl: `${placeholderBaseUrl}/600x900.png`,
    imageHint: 'manga volume art book',
    rating: 8.8,
    releaseDate: '2023-11-01',
    genre: ['Slice of Life', 'Drama', 'Supernatural', 'Art'],
    chapters: 10,
    status: 'Completed',
  },
  // Add new manga items to this array
  {
    id: '1', // Example: if MangaCard links to /manga/1
    type: 'manga',
    title: "Epic Adventure Vol. 1 (Detail)",
    description: "A thrilling journey begins into uncharted territories, full of mystery and ancient powers.",
    longDescription: "This is the detailed description for Epic Adventure Vol. 1. It expands on the summary and provides more context to the story, characters, and world. Readers can expect a richly woven narrative that keeps them engaged from the first page to the last. The artwork is stunning, capturing the essence of adventure and fantasy.",
    imageUrl: "https://placehold.co/600x900.png",
    imageHint: "adventure manga detail",
    rating: 9.0,
    releaseDate: "2023-01-10",
    genre: ["Adventure", "Fantasy", "Mystery"],
    chapters: 12,
    status: "Ongoing"
  },
  {
    id: '2', // Example: if MangaCard links to /manga/2
    type: 'manga',
    title: "Cyber Samurai Tales (Detail)",
    description: "Neon-lit streets and sharp katanas define this tale of honor and rebellion in a dystopian future.",
    longDescription: "Cyber Samurai Tales plunges you into a neon-drenched, dystopian future where technology and tradition collide. Follow the path of a lone samurai navigating a world of cybernetic enhancements, corporate espionage, and a quest for honor. This series is known for its striking visuals and thought-provoking themes.",
    imageUrl: "https://placehold.co/600x900.png",
    imageHint: "cyberpunk manga detail",
    rating: 8.5,
    releaseDate: "2023-05-20",
    genre: ["Cyberpunk", "Sci-Fi", "Action"],
    chapters: 8,
    status: "Completed"
  },
  {
    id: '3', // Example: if MangaCard links to /manga/3
    type: 'manga',
    title: "Mystic Scroll Chronicles (Detail)",
    description: "Unravel ancient secrets and forbidden magic as heroes rise to challenge a looming darkness.",
    longDescription: "The Mystic Scroll Chronicles invites you to a world brimming with ancient magic, hidden lore, and heroes destined to confront a gathering darkness. This manga is praised for its intricate plot, deep character development, and the beautifully rendered magical system that forms the backbone of its universe.",
    imageUrl: "https://placehold.co/600x900.png",
    imageHint: "fantasy manga detail",
    rating: 9.2,
    releaseDate: "2022-11-05",
    genre: ["Fantasy", "Magic", "Adventure"],
    chapters: 15,
    status: "Ongoing"
  }
];

const soundtracksData: ContentDetail[] = [
  {
    id: 'soundtrack-melodies-of-creation',
    type: 'soundtrack',
    title: 'Melodies of Creation: Original Score',
    description: "The unforgettable and sweeping orchestral score that brings a universe of imagination to life.",
    longDescription: "Experience the profound emotive power of the 'Melodies of Creation' soundtrack. Featuring iconic orchestral themes and deeply atmospheric electronic tracks, this score perfectly complements the epic scale of its source material. Learn about the composer's unique inspirations, the blend of traditional and synthesized instruments used, and how each carefully crafted piece enhances the overarching narrative of creation and conflict.",
    imageUrl: `${placeholderBaseUrl}/600x600.png`,
    imageHint: 'soundtrack album art space',
    rating: 9.5,
    releaseDate: '2023-12-05',
    genre: ['Orchestral', 'Electronic', 'Ambient', 'Cinematic'],
    artist: 'Maestro Harmonix & The Digital Virtuosos',
    tracks: [
      { title: 'Genesis of Worlds', duration: '4:15' },
      { title: 'Celestial Titans\' Dance', duration: '5:30' },
      { title: 'Whispers from the Void', duration: '3:50' },
      { title: 'Neon Heartbeat of the Metropolis', duration: '4:05'},
      { title: 'Finality and the New Dawn', duration: '6:10'},
    ],
  },
];
// --- End Data Definitions ---


async function getContentDetails(type: string, id: string): Promise<ContentDetail | null> {
  console.log(`Fetching details for type: ${type}, id: ${id}`);
  
  switch (type) {
    case 'movie':
      return moviesData.find(item => item.id === id) || null;
    case 'anime':
      return animeData.find(item => item.id === id) || null;
    case 'manga':
      // Ensure manga IDs in mangaData are strings if 'id' from params is a string
      return mangaData.find(item => item.id.toString() === id) || null;
    case 'soundtrack':
      return soundtracksData.find(item => item.id === id) || null;
    default:
      return null;
  }
}

export async function generateMetadata({ params }: { params: { type: string; id: string } }): Promise<Metadata> {
  const content = await getContentDetails(params.type, params.id);
  if (!content) {
    return {
      title: 'ناوەڕۆک نەدۆزرایەوە | StreamVerse',
      description: 'ناوەڕۆکی داواکراو نەدۆزرایەوە.',
    };
  }
  return {
    title: `${content.title} | StreamVerse`,
    description: content.description,
  };
}

interface ContentDetailPageProps {
  params: {
    type: string;
    id:string;
  };
}

export default async function ContentDetailPage({ params }: ContentDetailPageProps) {
  const { type, id } = params;
  const content = await getContentDetails(type, id);

  if (!content) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-16 flex-grow flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl font-headline text-primary mb-4">٤٠٤ - ناوەڕۆک نەدۆزرایەوە</h1>
          <p className="text-lg text-muted-foreground mb-8">
            {type} کە بۆی دەگەڕێیت (ID: "{id}") لەوە دیارە لە ئیثیری دیجیتاڵ ون بووە.
          </p>
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-5 w-5" />
              گەڕانەوە بۆ ناوچەی ئارام (ماڵەوە)
            </Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  let sectionId;
  if (type === 'movie' || type === 'anime') {
    sectionId = 'movies';
  } else if (type === 'manga') {
    sectionId = 'manga';
  } else if (type === 'soundtrack') {
    sectionId = 'soundtracks';
  } else {
    sectionId = ''; 
  }


  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow pt-24 pb-10 md:pt-28 md:pb-12">
        <div className="container mx-auto px-4">
          <Button asChild variant="outline" className="w-auto mb-6 md:mb-8 group transition-all hover:shadow-md hover:border-primary/50">
             <Link href={`/#${sectionId}`}>
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              بگەڕێوە بۆ گەڕان
            </Link>
          </Button>

          <Card className="overflow-hidden shadow-2xl bg-card border-border/30 rounded-xl">
            <div className="grid md:grid-cols-3 gap-0">
              <div className="md:col-span-1 relative aspect-[2/3] md:aspect-auto min-h-[450px] md:min-h-0 md:max-h-[700px]">
                <Image
                  src={content.imageUrl}
                  alt={`وێنەی ڕووکەشی بۆ ${content.title}`}
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw" 
                  style={{ objectFit: 'cover' }} 
                  className="rounded-t-xl md:rounded-l-xl md:rounded-tr-none"
                  data-ai-hint={content.imageHint || content.type + " cover"}
                  priority={true}
                />
              </div>
              <div className="md:col-span-2 p-6 md:p-10 flex flex-col">
                <CardHeader className="p-0 mb-3 md:mb-4">
                  <CardTitle className="font-headline text-3xl sm:text-4xl lg:text-5xl text-primary mb-2 leading-tight">
                    {content.title}
                  </CardTitle>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                    <span className="capitalize font-semibold">{content.type}</span>
                    {content.releaseDate && (
                      <>
                        <span className="text-border">|</span>
                        <span>{new Date(content.releaseDate).getFullYear()}</span>
                      </>
                    )}
                    {content.status && (
                       <>
                        <span className="text-border">|</span>
                        <span className="px-2 py-0.5 bg-secondary text-xs rounded-sm capitalize">{content.status}</span>
                       </>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="p-0 flex-grow space-y-5 md:space-y-6">
                  {content.rating && (
                    <RatingStars rating={content.rating} maxRating={10} starSize={22} className="mb-1" />
                  )}

                  <CardDescription className="text-base md:text-lg text-foreground/85 leading-relaxed">
                    {content.longDescription || content.description}
                  </CardDescription>

                  {content.genre && content.genre.length > 0 && (
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">چەشن</h4>
                      <div className="flex flex-wrap gap-2">
                        {content.genre.map(g => (
                          <span key={g} className="px-3 py-1.5 text-xs bg-secondary text-secondary-foreground rounded-full shadow-sm">{g}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {content.type === 'movie' && content.director && (
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-1">دەرهێنەر</h4>
                      <p className="text-muted-foreground">{content.director}</p>
                    </div>
                  )}

                  {content.type === 'anime' && content.episodes && (
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-1">ئەڵقە</h4>
                      <p className="text-muted-foreground">{content.episodes}</p>
                    </div>
                  )}

                  {content.type === 'manga' && content.chapters && (
                     <div>
                      <h4 className="text-lg font-semibold text-foreground mb-1">بەرگ</h4>
                      <p className="text-muted-foreground">{content.chapters}</p>
                    </div>
                  )}

                  {content.type === 'soundtrack' && content.artist && (
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-1">هونەرمەند</h4>
                      <p className="text-muted-foreground">{content.artist}</p>
                    </div>
                  )}

                  {content.type === 'soundtrack' && content.tracks && content.tracks.length > 0 && (
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">لیستی گۆرانییەکان</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground list-decimal list-inside bg-secondary/30 p-4 rounded-md">
                        {content.tracks.map(track => (
                          <li key={track.title} className="flex justify-between items-center group">
                            <span>{track.title}</span>
                            <span className="text-xs px-2 py-0.5 bg-background rounded-sm shadow-sm group-hover:text-primary">{track.duration}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>

                <div className="mt-auto pt-6 md:pt-8">
                    <Button size="lg" className="w-full md:w-auto font-headline tracking-wider text-base py-3 animate-pulse-red">
                        {content.type === 'movie' && 'ئێستا فیلمەکە ببینە'}
                        {content.type === 'anime' && 'دەستپێکردنی بینینی ئەنیمێ'}
                        {content.type === 'manga' && 'خوێندنەوەی ئەم مانگایە'}
                        {content.type === 'soundtrack' && 'گوێگرتن لە مۆسیقاکە'}
                    </Button>
                </div>

              </div>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
    

    
