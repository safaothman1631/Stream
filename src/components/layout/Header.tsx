
'use client';
import type React from 'react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Logo from '@/components/common/Logo';
import MainNav from '@/components/layout/MainNav';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Search, X, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const Header: React.FC = () => {
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out",
        isScrolled ? "bg-background/90 shadow-lg backdrop-blur-sm py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Logo />
        <div className="hidden md:flex items-center gap-6">
          <MainNav />
          <div className="relative flex items-center">
            <Input
              type="search"
              placeholder="بگەڕێ..."
              className={cn(
                "transition-all duration-300 ease-out rounded-full h-9 text-sm",
                isSearchExpanded ? "w-60 pl-4 pr-10" : "w-0 p-0 border-transparent"
              )}
              onFocus={() => setIsSearchExpanded(true)}
              onBlur={() => setIsSearchExpanded(false)}
            />
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "rounded-full h-9 w-9",
                isSearchExpanded ? "absolute right-0 text-muted-foreground" : "text-foreground"
              )}
              onClick={() => setIsSearchExpanded(!isSearchExpanded)}
              aria-label="گەڕان"
            >
              <Search className="h-5 w-5" />
            </Button>
          </div>
          <Button asChild variant="ghost" size="icon" className="rounded-full">
            <Link href="/auth" aria-label="هەژمار">
              <User className="h-5 w-5" />
            </Link>
          </Button>
        </div>
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="کردنەوەی مێنو">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] bg-background p-6 flex flex-col">
              <SheetHeader className="sr-only">
                <SheetTitle>مێنو</SheetTitle>
              </SheetHeader>
              <div className="flex justify-between items-center mb-6">
                 <Logo />
                 <Button variant="ghost" size="icon" onClick={closeMobileMenu} aria-label="داخستنی مێنو">
                    <X className="h-6 w-6" />
                  </Button>
                </div>
              <div className="flex-grow">
                <MainNav onItemClick={closeMobileMenu}/>
                <div className="relative flex items-center mt-6">
                  <Input
                    type="search"
                    placeholder="بگەڕێ..."
                    className="w-full pl-4 pr-10 rounded-full h-10 text-sm"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground h-8 w-8"
                    aria-label="گەڕان"
                  >
                    <Search className="h-5 w-5" />
                  </Button>
                </div>
              </div>
              <div className="mt-auto">
                <Button asChild variant="default" className="w-full" onClick={closeMobileMenu}>
                  <Link href="/auth">
                    <User className="mr-2 h-5 w-5" />
                    هەژمار / ناساندن
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
