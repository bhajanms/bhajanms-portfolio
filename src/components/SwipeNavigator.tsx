"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

const pages = [
  "/",
  "/about",
  "/projects",
  "/contact"
];

export default function SwipeNavigator({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;
  const currentIndex = pages.indexOf(pathname);
  const showPrev = currentIndex > 0;
  const showNext = currentIndex < pages.length - 1 && currentIndex !== -1;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (currentIndex === -1) return;

    if (pathname === "/" && isRightSwipe) return;

    if (isLeftSwipe && showNext) {
      router.push(pages[currentIndex + 1]);
    } else if (isRightSwipe && showPrev) {
      router.push(pages[currentIndex - 1]);
    }
  };

  const goToPrev = () => {
    if (showPrev) router.push(pages[currentIndex - 1]);
  };

  const goToNext = () => {
    if (showNext) router.push(pages[currentIndex + 1]);
  };

  return (
    <div 
      onTouchStart={onTouchStart} 
      onTouchMove={onTouchMove} 
      onTouchEnd={onTouchEnd}
      className="flex-grow flex flex-col w-full min-h-screen relative"
    >
      {children}

      {/* Floating Navigation Buttons */}
      {showPrev && (
        <button
          onClick={goToPrev}
          aria-label="Previous Page"
          className="fixed left-2 md:left-6 top-1/2 -translate-y-1/2 z-[60] p-2 bg-black/20 hover:bg-white/10 border border-white/10 rounded-full text-white/50 hover:text-white backdrop-blur-md transition-all shadow-lg"
        >
          <ChevronLeft size={28} />
        </button>
      )}

      {showNext && (
        <button
          onClick={goToNext}
          aria-label="Next Page"
          className="fixed right-2 md:right-6 top-1/2 -translate-y-1/2 z-[60] p-2 bg-black/20 hover:bg-white/10 border border-white/10 rounded-full text-white/50 hover:text-white backdrop-blur-md transition-all shadow-lg"
        >
          <ChevronRight size={28} />
        </button>
      )}
    </div>
  );
}
