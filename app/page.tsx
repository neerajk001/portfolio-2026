'use client';

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Identity from "./components/Identity";
import WorkFeed from "./components/WorkFeed";
import DocsSystem from "./components/DocsSystem";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Experience from "./components/Experience";
import Blogs from "./components/Blogs";

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

type Tab = 'work' | 'about' | 'experience' | 'blogs';

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('work');
  const leftRef = useRef<HTMLElement>(null);
  const rightRef = useRef<HTMLElement>(null);
  const mainContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only apply parallax on desktop (xl breakpoint)
    const checkDesktop = () => window.innerWidth >= 1280;
    
    if (!checkDesktop() || !leftRef.current || !rightRef.current || !mainContentRef.current) {
      return;
    }

    // Get the scroll containers (the inner divs)
    const leftScrollContainer = leftRef.current.querySelector('div');
    const rightScrollContainer = rightRef.current.querySelector('div');

    if (!leftScrollContainer || !rightScrollContainer) return;

    // Parallax speed multipliers - more pronounced scrolling
    const leftParallaxSpeed = 0.7;   // Left sidebar scrolls at 70% speed
    const rightParallaxSpeed = 0.65; // Right sidebar scrolls at 65% speed

    // Track when user is scrolling sidebars independently
    let isLeftScrolling = false;
    let isRightScrolling = false;
    let rafId: number | null = null;

    // Track sidebar scrolls to prevent interference
    const handleLeftScroll = () => {
      isLeftScrolling = true;
      setTimeout(() => { isLeftScrolling = false; }, 300);
    };

    const handleRightScroll = () => {
      isRightScrolling = true;
      setTimeout(() => { isRightScrolling = false; }, 300);
    };

    leftScrollContainer.addEventListener('scroll', handleLeftScroll, { passive: true });
    rightScrollContainer.addEventListener('scroll', handleRightScroll, { passive: true });

    // Create parallax effect using window scroll
    const handleWindowScroll = () => {
      if (isLeftScrolling || isRightScrolling) return;
      
      // Cancel any pending animation frame
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }

      rafId = requestAnimationFrame(() => {
        const windowScroll = window.scrollY || document.documentElement.scrollTop;
        const mainContent = mainContentRef.current;
        if (!mainContent) return;
        
        // Calculate scroll progress based on document height
        const documentHeight = document.documentElement.scrollHeight;
        const windowHeight = window.innerHeight;
        const maxScroll = documentHeight - windowHeight;
        const scrollProgress = maxScroll > 0 ? Math.min(windowScroll / maxScroll, 1) : 0;
        
        // Apply parallax to left sidebar
        if (!isLeftScrolling && leftScrollContainer) {
          const leftMaxScroll = leftScrollContainer.scrollHeight - leftScrollContainer.clientHeight;
          if (leftMaxScroll > 0) {
            const targetScroll = leftMaxScroll * scrollProgress * leftParallaxSpeed;
            // Direct scroll without threshold check for more responsive movement
            leftScrollContainer.scrollTop = targetScroll;
          }
        }
        
        // Apply parallax to right sidebar
        if (!isRightScrolling && rightScrollContainer) {
          const rightMaxScroll = rightScrollContainer.scrollHeight - rightScrollContainer.clientHeight;
          if (rightMaxScroll > 0) {
            const targetScroll = rightMaxScroll * scrollProgress * rightParallaxSpeed;
            // Direct scroll without threshold check for more responsive movement
            rightScrollContainer.scrollTop = targetScroll;
          }
        }
      });
    };

    // Listen to window scroll
    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    
    // Initial call to set initial positions
    handleWindowScroll();

    // Handle window resize
    const handleResize = () => {
      handleWindowScroll();
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleWindowScroll);
      window.removeEventListener('resize', handleResize);
      leftScrollContainer.removeEventListener('scroll', handleLeftScroll);
      rightScrollContainer.removeEventListener('scroll', handleRightScroll);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case 'work':
        return <WorkFeed />;
      case 'about':
        return <About />;
      case 'experience':
        return <Experience />;
      case 'blogs':
        return <Blogs />;
      default:
        return <WorkFeed />;
    }
  };

  return (
    // Main Layout Grid: 1 column on mobile, 3 defined columns on XL screens
    <div className="grid grid-cols-1 xl:grid-cols-[300px_1fr_240px] min-h-screen border-t-2 border-black bg-gray-50">
      <Identity ref={leftRef} />
      <div ref={mainContentRef} className="col-span-1 flex flex-col bg-gray-50 relative">
        <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
        {renderContent()}
      </div>
      <DocsSystem 
        ref={rightRef}
      />
    </div>
  );
}
