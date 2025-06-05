import Link from 'next/link';
import type React from 'react';

const Logo: React.FC = () => {
  return (
    <Link href="/" className="text-3xl font-headline text-primary hover:text-primary/80 transition-colors">
      StreamVerse
    </Link>
  );
};

export default Logo;
