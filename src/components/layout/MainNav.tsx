
'use client';
import Link from 'next/link';
import type React from 'react';
import { cn } from '@/lib/utils';
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

const navConfigData = [
  {
    triggerLabel: 'فیلم',
    mainPageHref: '#movies',
    mainPageLabel: 'هەموو فیلمەکان',
    subItems: [
      { href: '#movies/action', label: 'ئەکشن' },
      { href: '#movies/comedy', label: 'کۆمێدی' },
      { href: '#movies/sci-fi', label: 'زانستی خەیاڵی' },
      { href: '#movies/drama', label: 'دراما' },
      { href: '#movies/horror', label: 'ترسناک' },
      { href: '#movies/thriller', label: 'سەرسووکهێنەر' },
      { href: '#movies/romance', label: 'خۆشەویستی' },
      { href: '#movies/fantasy', label: 'فەنتازی' },
      { href: '#movies/animation', label: 'ئەنیمەیشن' },
      { href: '#movies/documentary', label: 'بەڵگەفیلم' },
    ],
  },
  {
    triggerLabel: 'ئەنیمێ',
    mainPageHref: '#movies', // Changed from #anime to #movies
    mainPageLabel: 'هەموو ئەنیمێکان',
    subItems: [
      { href: '#anime/series', label: 'زنجیرە' },
      { href: '#anime/film', label: 'فیلم' },
      { href: '#anime/shonen', label: 'شۆنێن' },
      { href: '#anime/shojo', label: 'شۆجۆ' },
      { href: '#anime/isekai', label: 'ئیسێکای' },
      { href: '#anime/slice-of-life', label: 'بریتی لە ژیان' },
      { href: '#anime/mecha', label: 'مێکا' },
    ],
  },
  {
    triggerLabel: 'مانگا',
    mainPageHref: '#manga',
    mainPageLabel: 'هەموو مانگا و کۆمیکەکان',
    subItems: [
      { href: '#manga/manga', label: 'مانگا (یابانی)' },
      { href: '#manga/manhwa', label: 'مانهوا (کۆری)' },
      { href: '#manga/manhua', label: 'مانهوا (چینی)' },
      { href: '#manga/webtoons', label: 'وێبتوون' },
      { href: '#manga/shonen', label: 'مانگای شۆنێن' },
      { href: '#manga/shojo', label: 'مانگای شۆجۆ' },
    ],
  },
  {
    triggerLabel: 'مۆسیقا',
    mainPageHref: '#soundtracks',
    mainPageLabel: 'گەڕان بۆ مۆسیقاکان',
    subItems: [], 
  },
];

const MainNav: React.FC<{ onItemClick?: () => void }> = ({ onItemClick }) => {
  const isMobile = useIsMobile();

  return (
    <Menubar className={cn(
      "bg-transparent border-none p-0 h-auto rounded-none",
      "flex items-stretch md:items-center gap-0 md:gap-0.5",
      isMobile ? "flex-col w-full" : "flex-row"
    )}>
      {navConfigData.map((item) => (
        <MenubarMenu key={item.triggerLabel}>
          <MenubarTrigger
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary focus:bg-accent/50 data-[state=open]:bg-accent/50 text-foreground/80 cursor-pointer",
              "px-3 py-2.5 flex items-center group rounded-sm",
              isMobile ? "justify-between w-full h-auto" : "h-full md:w-auto"
            )}
            onClick={(e) => {
              if (item.mainPageHref.startsWith('#') && window.location.pathname === '/') {
                // If on homepage and it's a hash link, manually scroll
                const targetId = item.mainPageHref.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                  e.preventDefault(); // Prevent default hash link behavior if we're manually scrolling
                  targetElement.scrollIntoView({ behavior: 'smooth' });
                }
              }
              // For mobile, onItemClick will close the menu.
              // For desktop, the Link component will handle navigation for non-hash links.
              if (isMobile && onItemClick) {
                // Check if it's a main page link or a subitem to decide if we should immediately close.
                // This logic might need refinement based on desired UX for submenus on mobile.
                 if (!item.subItems || item.subItems.length === 0) {
                    onItemClick();
                 }
              }
            }}
          >
            {/* We wrap the trigger content in a Link if it's a direct navigation item,
                otherwise, it's just a trigger for a submenu.
                However, MenubarTrigger itself is a button, so direct Link wrapping might be tricky.
                The MenubarItems *inside* the content should be Links.
            */}
             <Link href={item.mainPageHref} passHref legacyBehavior={item.mainPageHref.startsWith('#')}>
                <a className="flex items-center justify-between w-full" onClick={(e) => {
                  if (item.mainPageHref.startsWith('#') && window.location.pathname === '/') {
                    const targetId = item.mainPageHref.substring(1);
                    const targetElement = document.getElementById(targetId);
                    if (targetElement) {
                      e.preventDefault();
                      targetElement.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                  if (onItemClick) onItemClick();
                }}>
                  <span>{item.triggerLabel}</span>
                  {item.subItems && item.subItems.length > 0 && (
                    isMobile 
                      ? <ChevronRight className="ml-1 h-4 w-4 flex-shrink-0" /> 
                      : <ChevronDown className="ml-1 h-4 w-4 flex-shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                  )}
                </a>
            </Link>
          </MenubarTrigger>
          
          <MenubarContent 
            side={isMobile ? 'right' : 'bottom'} 
            align={isMobile ? 'start' : 'center'}
            sideOffset={isMobile ? 0 : 5}
            alignOffset={isMobile ? -5 : 0}
          >
            <MenubarItem asChild>
              <Link href={item.mainPageHref} onClick={onItemClick} className="font-semibold cursor-pointer">
                {item.mainPageLabel || `بینین ${item.triggerLabel}`}
              </Link>
            </MenubarItem>

            {item.subItems && item.subItems.length > 0 && (
              <>
                {item.subItems.map((subItem) => (
                  <MenubarItem key={subItem.label} asChild>
                    <Link href={subItem.href} onClick={(e) => {
                       // Sub-items currently don't do anything functional, so prevent default if it's just a hash
                      if (subItem.href.startsWith('#')) {
                        e.preventDefault(); 
                        console.log(`Sub-item clicked: ${subItem.label} - Navigation to ${subItem.href} not implemented yet.`);
                        // Here you could implement filtering logic or scrolling to a more specific sub-section if it existed
                      }
                      if (onItemClick) onItemClick();
                    }} className="cursor-pointer">
                      {subItem.label}
                    </Link>
                  </MenubarItem>
                ))}
              </>
            )}
          </MenubarContent>
        </MenubarMenu>
      ))}
    </Menubar>
  );
};

export default MainNav;
    