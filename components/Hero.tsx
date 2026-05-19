'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Globe, Camera, Zap } from 'lucide-react';

const ROLES = ["Web Designer", "Game Server Host", "Cinematographer", "Photographer"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#05070A]">
      {/* Editorial Background Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-navy/20 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-yellow-accent/5 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />
      </div>

      {/* Hero Visual Layer */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-40 grayscale-[0.3]"
          poster="https://picsum.photos/seed/aryan-hero/1920/1080"
        >
           {/* Add user's cinematography work here */}
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-[#05070A]/30 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-yellow-accent text-xs font-bold tracking-[0.4em] uppercase mb-8"
          >
            Cinematographer & Full-Stack Developer
          </motion.span>
          
          <div className="relative mb-6">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
              className="text-[12vw] font-display font-black leading-[0.85] text-outline uppercase select-none tracking-tighter"
            >
              Creative<br />Developer
            </motion.h1>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full">
              <motion.h2
                className="text-4xl md:text-8xl font-display font-bold tracking-tighter text-white drop-shadow-2xl"
              >
                Aryan Dwivedi
              </motion.h2>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.8 }}
            className="flex gap-4 text-[10px] font-mono tracking-widest uppercase mt-8"
          >
            {ROLES.map((role, idx) => (
              <span key={role} className="flex items-center gap-2">
                [{role}]
                {idx < ROLES.length - 1 && <span className="opacity-30">/</span>}
              </span>
            ))}
          </motion.div>

          {/* Bottom Action/Filter Bar (Editorial Style) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 glass flex items-center gap-8 h-14 px-8 rounded-full border border-white/10"
          >
            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="text-yellow-accent">01</span>
              <span>WEB DEV</span>
            </div>
            <div className="w-px h-4 bg-white/20" />
            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="opacity-30">02</span>
              <span>HOSTING</span>
            </div>
            <div className="w-px h-4 bg-white/20" />
            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="opacity-30">03</span>
              <span>MEDIA</span>
            </div>
            <div className="ml-8 text-[10px] opacity-40 font-mono tracking-tighter hidden md:block">
              SCROLL TO EXPLORE
            </div>
          </motion.div>
        </div>
      </div>

      {/* Info Card (Editorial Origins) */}
      <div className="absolute bottom-24 left-12 hidden lg:block text-left max-w-[280px]">
        <div className="w-[1px] h-10 bg-gradient-to-b from-navy to-transparent mb-4" />
        <p className="text-[10px] font-bold text-yellow-accent uppercase tracking-[0.2em] mb-2">Origins</p>
        <p className="text-xs leading-relaxed text-gray-400 font-medium">
          Based in Rewa, India. <br />
          16-year-old student at Geeta Jyoti. <br />
          Crafting digital experiences since 2022.
        </p>
      </div>

      {/* Side Label */}
      <div className="absolute bottom-6 left-12 text-[10px] opacity-20 font-mono tracking-[0.3em] uppercase">
        Portfolio System v2.1 // Rewa, MP
      </div>
    </section>
  );
}
