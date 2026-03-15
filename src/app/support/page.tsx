'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Search, Download, FileText, Settings, ShieldAlert, BookOpen } from 'lucide-react';

const supportCategories = [
  { icon: Download, title: "DOWNLOADS", desc: "Get the latest software and drivers." },
  { icon: FileText, title: "WARRANTY", desc: "Check your warranty status and register products." },
  { icon: Settings, title: "SPARE PARTS", desc: "Find replacement components for your gear." },
  { icon: ShieldAlert, title: "TROUBLESHOOTING", desc: "Fix common issues and errors." },
  { icon: BookOpen, title: "MANUALS", desc: "Setup guides and documentation." },
];

export default function SupportPage() {
  return (
    <main className="relative w-full min-h-screen bg-[#050505] pt-32 pb-20 px-[6%]">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-accent/20 blur-[150px] pointer-events-none z-0"></div>

      {/* Main Header & Search */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center mt-10 mb-20">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-heading text-4xl md:text-5xl font-bold text-white tracking-widest uppercase mb-6"
        >
          HOW CAN WE <span className="text-accent underline decoration-4 underline-offset-8">HELP?</span>
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-2xl relative"
        >
          <input 
            type="text" 
            placeholder="Search for your product (e.g., G502 LIGHTSPEED)"
            className="w-full bg-[#111] border-2 border-white/10 text-white px-8 py-5 rounded-full font-sans text-lg focus:outline-none focus:border-accent focus:shadow-[0_0_20px_rgba(230,0,0,0.3)] transition-all duration-300 placeholder:text-white/30"
          />
          <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-accent hover:bg-white hover:text-black text-white p-3 rounded-full transition-colors duration-300">
            <Search className="w-5 h-5" />
          </button>
        </motion.div>
      </section>

      {/* Categories Grid */}
      <section className="relative z-10 max-w-6xl mx-auto">
        <h3 className="font-heading text-xl text-white/50 tracking-widest mb-8 text-center uppercase">Self-Service Resources</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {supportCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.a
                href="#"
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex flex-col items-center text-center bg-[#0a0a0a] border border-white/5 p-8 rounded-2xl hover:bg-white/5 hover:border-accent/50 transition-all duration-300"
              >
                <div className="bg-white/5 p-4 rounded-full mb-6 group-hover:bg-accent/20 group-hover:text-accent transition-colors duration-300 text-white/80">
                  <Icon className="w-8 h-8" />
                </div>
                <h4 className="font-heading text-lg font-bold tracking-widest text-white mb-2">{category.title}</h4>
                <p className="font-sans text-white/50 text-sm leading-relaxed">{category.desc}</p>
              </motion.a>
            );
          })}
        </div>
      </section>

      {/* Chat / Contact Banner */}
      <section className="relative z-10 max-w-6xl mx-auto mt-20">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#111] to-[#0a0a0a] border border-white/10 rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div>
            <h3 className="font-heading text-2xl font-bold text-white mb-3">STILL NEED ASSISTANCE?</h3>
            <p className="font-sans text-white/60 text-lg">Our G-Team experts are available 24/7 to help you get back in the game.</p>
          </div>
          <button className="shrink-0 px-8 py-4 bg-accent text-white font-heading font-bold tracking-widest text-sm hover:bg-white hover:text-black transition-all duration-300 rounded-full shadow-[0_0_20px_rgba(230,0,0,0.4)]">
            CONTACT SUPPORT
          </button>
        </motion.div>
      </section>

    </main>
  );
}
