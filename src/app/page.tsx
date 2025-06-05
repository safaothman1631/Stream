
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import ShowcaseSection from '@/components/sections/ShowcaseSection';
import MangaSection from '@/components/sections/MangaSection';
import SoundtrackPlayerSection from '@/components/sections/SoundtrackPlayerSection';

// Placeholder data for initial showcase items (can be empty if AI fetches on load)
const initialMovies = [
  { id: 'movie-1', title: "Galaxy Quest: The Remastered Journey", description: "A cult classic space opera parody, now beautifully remastered.", imageUrl: "https://placehold.co/300x450.png", type: "movie" as const, rating: 8.2, imageHint: "sci-fi comedy movie" },
  { id: 'movie-epic-adventure', title: "Chronoscape Paradox", description: "A thrilling journey through time with unexpected consequences.", imageUrl: "https://placehold.co/300x450.png", type: "movie" as const, rating: 8.9, imageHint: "time travel movie" },
  { id: 'movie-3-placeholder', title: "The Last Sorcerer (Placeholder)", description: "Magic is fading, and only one can save it. (Example Item)", imageUrl: "https://placehold.co/300x450.png", type: "movie" as const, rating: 6.9, imageHint: "fantasy movie" },
];


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ShowcaseSection 
          id="movies" 
          title="فیلم و ئەنیمێی باو" 
          initialContentType="movie"
          initialItems={initialMovies} // Pass updated initial items
        />
        <MangaSection />
        <SoundtrackPlayerSection />
      </main>
      <Footer />
    </div>
  );
}

    
