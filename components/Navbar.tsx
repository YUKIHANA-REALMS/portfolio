'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Mail } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6"
    >
      <div className="glass flex items-center justify-between w-full max-w-5xl px-8 py-3 rounded-full border border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-yellow-accent flex items-center justify-center text-black font-black text-[10px] glow-yellow">
            AD
          </div>
          <Link href="/" className="text-sm font-display font-black tracking-tighter text-white uppercase">
            Aryan.DW
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
          <Link href="#about" className="hover:text-white transition-colors">Origins</Link>
          <Link href="#projects" className="hover:text-white transition-colors">Archive</Link>
          <Link href="#gallery" className="hover:text-white transition-colors">Visuals</Link>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-black px-6 py-2 rounded-full font-black text-[10px] tracking-tight uppercase transition-all"
          onClick={() => window.location.href = 'mailto:aryandw2010@gmail.com'}
        >
          Contact
        </motion.button>
      </div>
    </motion.nav>
  );
}
