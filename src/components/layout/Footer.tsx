
import type React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="py-8 border-t border-border/20">
      <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
        <p>&copy; {currentYear} StreamVerse. هەموو مافەکان پارێزراون.</p>
        <p className="mt-1">دروستکراوە بە حەز بۆ سینەما و کۆد.</p>
      </div>
    </footer>
  );
};

export default Footer;

    
