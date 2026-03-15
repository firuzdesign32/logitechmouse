'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-[999] flex justify-between items-center py-6 px-[6%] text-white bg-[#050505] border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
      <div className="hidden md:flex gap-10 font-sans text-sm tracking-wide text-white drop-shadow-md font-medium">
        <Link 
          href="/" 
          className={`transition-colors duration-300 ${pathname === '/' ? 'text-accent' : 'hover:text-accent'}`}
        >
          Home
        </Link>
        <Link 
          href="/shop" 
          className={`transition-colors duration-300 ${pathname === '/shop' ? 'text-accent' : 'hover:text-accent'}`}
        >
          Shop
        </Link>
        <Link 
          href="/about" 
          className={`transition-colors duration-300 ${pathname === '/about' ? 'text-accent' : 'hover:text-accent'}`}
        >
          About Us
        </Link>
        <Link 
          href="/support" 
          className={`flex items-center gap-1 transition-colors duration-300 ${pathname === '/support' ? 'text-accent' : 'hover:text-accent'}`}
        >
          Support <ChevronDown className="w-4 h-4 ml-1" />
        </Link>
      </div>
      
      <Link href="/" className="font-heading text-2xl font-bold tracking-[0.2em] drop-shadow-lg cursor-pointer hover:opacity-80 transition-opacity">
        LOGI<span className="text-accent">TECH</span>
      </Link>
      
      <button 
        className="md:hidden text-white hover:text-accent transition-colors duration-300"
        onClick={() => setIsOpen(true)}
      >
        <Menu className="w-8 h-8 drop-shadow-lg" />
      </button>

      {/* Mobile Slider Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 min-h-[100dvh] w-screen z-[9999] bg-[#050505] md:hidden flex flex-col pt-24 px-8"
          >
            {/* Close Button */}
            <button 
              className="absolute top-8 right-[6%] text-white hover:text-accent transition-colors duration-300 p-2"
              onClick={closeMenu}
            >
              <X className="w-10 h-10" />
            </button>
            
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="flex flex-col gap-8 font-heading text-3xl font-bold tracking-widest text-white mt-12"
            >
              <Link 
                href="/" 
                onClick={closeMenu}
                className={`transition-colors duration-300 border-b border-white/10 pb-4 ${pathname === '/' ? 'text-accent' : 'hover:text-accent'}`}
              >
                HOME
              </Link>
              <Link 
                href="/shop" 
                onClick={closeMenu}
                className={`transition-colors duration-300 border-b border-white/10 pb-4 ${pathname === '/shop' ? 'text-accent' : 'hover:text-accent'}`}
              >
                SHOP
              </Link>
              <Link 
                href="/about" 
                onClick={closeMenu}
                className={`transition-colors duration-300 border-b border-white/10 pb-4 ${pathname === '/about' ? 'text-accent' : 'hover:text-accent'}`}
              >
                ABOUT US
              </Link>
              <Link 
                href="/support" 
                onClick={closeMenu}
                className={`flex items-center justify-between transition-colors duration-300 border-b border-white/10 pb-4 ${pathname === '/support' ? 'text-accent' : 'hover:text-accent'}`}
              >
                SUPPORT <ChevronDown className="w-6 h-6" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
