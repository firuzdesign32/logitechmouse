'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <main className="relative w-full min-h-screen bg-[#050505] overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-[6%]">
        <div className="absolute inset-0 z-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-accent/20 blur-[150px] rounded-full"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-5xl md:text-8xl font-bold text-white tracking-tighter mb-6"
          >
            PLAY. EXPLORE. <span className="text-accent">CONNECT.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-xl md:text-2xl text-white/70 leading-relaxed font-light"
          >
            Logitech G is a team focused on pushing the boundaries of performance and exploring the possibilities of play.
          </motion.p>
        </div>
      </section>

      {/* Feature Split Section */}
      <section className="relative py-32 px-[6%] border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1"
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6 tracking-wide drop-shadow-md">
              INNOVATION IS OUR <span className="text-accent underline decoration-4 underline-offset-8">GAME</span>
            </h2>
            <p className="font-sans text-white/60 text-lg leading-loose mb-8">
              We advance gaming gear through constant innovation. We obsess over every detail so you can obsess over every play. The result? Unprecedented speed, accuracy, and reliability.
            </p>
            
            <div className="flex flex-col gap-6">
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
                <h4 className="font-heading text-xl text-white mb-2">HERO SENSOR</h4>
                <p className="font-sans text-white/50 text-sm">The most accurate gaming sensor ever. Zero smoothing, zero filtering.</p>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
                <h4 className="font-heading text-xl text-white mb-2">LIGHTSPEED WIRELESS</h4>
                <p className="font-sans text-white/50 text-sm">Pro-grade, high-performance wireless technology for latency-free gaming.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 md:order-2 relative h-[600px] flex items-center justify-center rounded-3xl overflow-hidden bg-gradient-to-br from-white/10 to-transparent border border-white/10"
          >
            <div className="absolute inset-0 bg-accent/10 blur-[80px]"></div>
            <img src="/assets/sequence/42_AOV_Cryptomatte_00045.webp" alt="Lightforce Technology" className="relative z-10 w-[120%] h-auto object-cover mix-blend-screen scale-150 -rotate-12 filter drop-shadow-[0_0_50px_rgba(230,0,0,0.3)]" />
          </motion.div>
          
        </div>
      </section>

    </main>
  );
}
