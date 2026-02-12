'use client';

import { useRef } from 'react';
import { useScroll } from 'framer-motion';
import Navbar from '@/components/Navbar';
import ScrollCanvas from '@/components/ScrollCanvas';
import Experience from '@/components/Experience';
import SpecsGrid from '@/components/SpecsGrid';
import Features from '@/components/Features';
import Footer from '@/components/Footer';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <main className="bg-black min-h-screen text-white">
      <Navbar />

      {/* 
        Master Scroll Container 
        Height 600vh means the user has to scroll 6 screens worth 
        to complete the animation sequence.
      */}
      <div ref={containerRef} className="h-[600vh] relative">
        <div className="sticky top-0 h-screen overflow-hidden">
          <ScrollCanvas scrollYProgress={scrollYProgress} />
          <Experience scrollYProgress={scrollYProgress} />
        </div>
      </div>

      {/* Content after the sequence */}
      <div className="relative z-10 bg-bugatti-black">
        <SpecsGrid />
        <Features />
        <Footer />
      </div>
    </main>
  );
}
