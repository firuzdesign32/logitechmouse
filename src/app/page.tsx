'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Menu } from 'lucide-react';
import ScrollytellingCanvas from '@/components/ScrollytellingCanvas';

export default function Home() {
  const container = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  // Master Scroll Timeline for 91 frames
  // Progress stops: 0%, 15%, 30%, 45%, 60%, 75%, 90%, 100%
  // 0-15: paused at 0
  // 15-30: scroll 0->30
  // 30-45: paused at 30
  // 45-60: scroll 30->60
  // 60-75: paused at 60
  // 75-90: scroll 60->90
  // 90-100: paused at 90
  const frameMapProgress = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1];
  const frameMapValues =   [0, 0,    30,  30,   60,  60,   90, 90];

  // Overlay Opacities
  // Hero section drops text in the first pause
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.1, 0.15], [0, 0, -50]);

  // Stat 1 visible during second pause (30% to 45%)
  const stat1Opacity = useTransform(scrollYProgress, [0.25, 0.3, 0.45, 0.5], [0, 1, 1, 0]);
  const stat1Y = useTransform(scrollYProgress, [0.25, 0.3, 0.45, 0.5], [50, 0, 0, -50]);

  // INT section visible during third pause (60% to 75%)
  const intOpacity = useTransform(scrollYProgress, [0.55, 0.6, 0.75, 0.8], [0, 1, 1, 0]);
  const intY = useTransform(scrollYProgress, [0.55, 0.6, 0.75, 0.8], [50, 0, 0, -50]);

  // Final CTA section visible at the end (90% to 100%)
  const ctaOpacity = useTransform(scrollYProgress, [0.85, 0.9, 1], [0, 1, 1]);
  const ctaY = useTransform(scrollYProgress, [0.85, 0.9, 1], [50, 0, 0]);

  return (
    <main ref={container} className="relative w-full bg-[#050505] h-[700vh]">
      
      {/* Grid Lines - Fixed Background */}
      <div className="grid-lines fixed inset-0 z-0 opacity-40">
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
      </div>

      {/* Background Interactive Canvas mapped to Scroll timeline */}
      <ScrollytellingCanvas 
        frameCount={91} 
        progress={scrollYProgress} 
        frameMapProgress={frameMapProgress} 
        frameMapValues={frameMapValues} 
      />
        
      {/* SCROLL OVERLAYS - Sticky position synced with scroll container */}
      <div className="fixed inset-0 pointer-events-none flex flex-col items-center justify-center z-30">
        
        {/* Hero Section Overlay */}
        <motion.div 
          style={{ opacity: heroOpacity, y: heroY }}
          className="absolute top-[20%] left-0 w-full flex flex-col items-center text-center px-4"
        >
          <h1 className="font-heading text-[6vw] text-white tracking-widest leading-tight uppercase font-light drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]">
            GROW UP WITH
          </h1>
          <div className="flex items-center gap-6 mt-4">
            <h2 className="font-heading text-[7vw] font-bold tracking-[0.2em] text-white uppercase drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]">
              G502 LIGHTSPEED
            </h2>
            <div className="bg-white/10 backdrop-blur-md rounded-full px-5 py-3 flex gap-3 items-center border border-white/20 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
              <span className="w-3 h-3 rounded-full bg-accent animate-pulse"></span>
              <span className="w-3 h-3 bg-accent rotate-45"></span>
            </div>
          </div>
          
          <div className="absolute top-[35vh] md:top-[40vh] left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 bg-black/40 p-5 rounded-2xl backdrop-blur-md border border-white/10 shadow-xl">
            <div className="text-accent animate-bounce-subtle text-2xl drop-shadow-[0_0_8px_#e60000]">↓</div>
            <div className="font-heading text-sm font-bold tracking-[0.2em] text-white text-center leading-loose">
              SCROLL<br/>DOWN
            </div>
          </div>
        </motion.div>

        {/* Feature Highlight 1 */}
        <motion.div 
          style={{ opacity: stat1Opacity, y: stat1Y }}
          className="absolute top-[40%] left-[8%] max-w-lg bg-black/60 p-8 rounded-2xl backdrop-blur-xl border border-white/10 shadow-2xl"
        >
          <h3 className="font-heading text-4xl font-bold text-white mb-5 tracking-wider flex items-center gap-4 drop-shadow-lg">
            ZERO <span className="w-5 h-5 border-4 border-accent rounded-full inline-block shadow-[0_0_15px_#e60000]"></span>
          </h3>
          <p className="font-sans text-white text-xl leading-relaxed drop-shadow-lg font-medium">
            Experience flawless tracking with the HERO 25K sensor. Zero smoothing, filtering, or acceleration across the entire DPI range.
          </p>
        </motion.div>

        {/* Final Details Overlay */}
        <motion.div 
          style={{ opacity: intOpacity, y: intY }}
          className="absolute top-[45%] right-[8%] max-w-lg bg-black/60 p-8 rounded-2xl backdrop-blur-xl border border-white/10 shadow-2xl"
        >
          <h3 className="font-heading text-4xl font-bold text-white mb-6 tracking-widest flex items-center gap-4 drop-shadow-lg">
            INT <span className="w-5 h-5 border-4 border-accent rounded-full inline-block shadow-[0_0_15px_#e60000]"></span>
          </h3>
          <p className="font-sans text-white/90 text-lg leading-[2] drop-shadow-lg font-medium">
            Experience The Ultimate Precision And Comfort With The Logitech G502. Designed To Enhance Your Gaming Performance And Revolutionize The Way You Play... <a href="#" className="text-accent hover:text-white font-bold transition-colors duration-300 ml-2 drop-shadow-[0_0_8px_#e60000]">More</a>
          </p>
        </motion.div>

        {/* CTA Overlay at bottom of scroll */}
        <motion.div 
          style={{ opacity: ctaOpacity, y: ctaY }}
          className="absolute top-[45%] left-1/2 -translate-x-1/2 text-center bg-black/50 p-12 rounded-3xl backdrop-blur-xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
        >
          <h3 className="font-heading text-5xl font-bold text-white mb-8 tracking-widest drop-shadow-2xl">
            OWN THE <span className="text-accent">LIMITLESS</span>
          </h3>
          <a href="/shop" className="pointer-events-auto inline-block px-12 py-5 bg-accent text-white font-heading font-bold tracking-widest text-xl hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_30px_rgba(230,0,0,0.6)]">
            ORDER NOW
          </a>
        </motion.div>
        
      </div>
    </main>
  );
}
