'use client';

import React from 'react';
import { motion } from 'framer-motion';

const products = [
  {
    id: 1,
    name: "G502 X PLUS",
    category: "WIRELESS GAMING MOUSE",
    price: "$159.99",
    image: "/assets/sequence/42_AOV_Cryptomatte_00000.webp",
    features: "LIGHTFORCE SWITCHES • LIGHTSPEED • HERO 25K"
  },
  {
    id: 2,
    name: "PRO X SUPERLIGHT 2",
    category: "WIRELESS GAMING MOUSE",
    price: "$159.00",
    image: "/assets/sequence/42_AOV_Cryptomatte_00060.webp",
    features: "60G ULTRA LIGHTWEIGHT • HERO 2 SENSOR"
  },
  {
    id: 3,
    name: "G915 TKL",
    category: "WIRELESS GAMING KEYBOARD",
    price: "$229.99",
    image: "/assets/sequence/42_AOV_Cryptomatte_00030.webp",
    features: "TACTILE SWITCHES • LIGHTSYNC RGB"
  },
  {
    id: 4,
    name: "PRO X 2 LIGHTSPEED",
    category: "WIRELESS GAMING HEADSET",
    price: "$249.00",
    image: "/assets/sequence/42_AOV_Cryptomatte_00085.webp",
    features: "GRAPHENE DRIVERS • DTS HEADPHONE:X 2.0"
  }
];

export default function ShopPage() {
  return (
    <main className="relative w-full min-h-screen bg-[#050505] pt-32 pb-20 px-[6%]">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Header */}
      <div className="mb-16">
        <h1 className="font-heading text-4xl md:text-6xl font-bold text-white tracking-widest uppercase flex items-center gap-6">
          ADVANCED <span className="text-accent">GEAR</span>
        </h1>
        <p className="mt-6 font-sans text-white/60 text-lg max-w-2xl leading-relaxed">
          Play at your peak with the highest performance gaming equipment. Designed with pros. Engineered to win.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            key={product.id} 
            className="group relative bg-[#0a0a0a] border border-white/5 rounded-2xl overflow-hidden hover:border-accent/40 transition-colors duration-500 cursor-pointer"
          >
            {/* Glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>
            
            <div className="relative z-10 p-8 h-full flex flex-col">
              <div className="h-64 mb-6 flex items-center justify-center relative">
                {product.image ? (
                   <img src={product.image} alt={product.name} className="w-full h-full object-contain filter drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-700 mix-blend-screen" />
                ) : (
                  <div className="w-full h-full bg-white/5 rounded-xl border border-white/10 flex items-center justify-center text-white/20 font-mono text-sm">
                    {product.name} RENDER
                  </div>
                )}
              </div>
              
              <div className="mt-auto">
                <p className="font-heading text-xs tracking-widest text-accent mb-2">{product.category}</p>
                <h3 className="font-heading text-2xl font-bold text-white mb-2">{product.name}</h3>
                <p className="font-sans text-sm text-white/50 mb-6 font-medium">{product.features}</p>
                
                <div className="flex items-center justify-between mt-4 pb-2 border-b border-white/10">
                  <span className="font-sans text-xl font-bold text-white">{product.price}</span>
                  <button className="font-heading text-sm font-bold tracking-widest text-white hover:text-accent transition-colors duration-300">
                    BUY NOW
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
