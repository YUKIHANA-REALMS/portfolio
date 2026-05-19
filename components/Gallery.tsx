'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Play } from 'lucide-react';

export default function Gallery() {
  const images = [
    "https://picsum.photos/seed/a1/600/600",
    "https://picsum.photos/seed/a2/600/600",
    "https://picsum.photos/seed/a3/600/600",
    "https://picsum.photos/seed/a4/600/600",
    "https://picsum.photos/seed/a5/600/600",
    "https://picsum.photos/seed/a6/600/600",
  ];

  return (
    <section id="gallery" className="py-24 bg-[#050505]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-5xl md:text-7xl font-display font-black uppercase text-outline mb-2">Visual</h2>
            <h2 className="text-5xl md:text-7xl font-display font-black uppercase">Moments</h2>
          </div>
          
          <motion.a
            whileHover={{ x: 10 }}
            href="https://instagram.com/aryan.dw27"
            target="_blank"
            className="flex items-center gap-3 text-yellow-accent font-bold tracking-widest text-sm"
          >
            <Instagram size={20} />
            <span>FOLLOW @ARYAN.DW27</span>
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {images.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative group rounded-[2.5rem] overflow-hidden bg-white/5 border border-white/10 ${idx % 3 === 1 ? "md:-translate-y-12" : ""}`}
            >
              <img src={src} alt="Gallery" className="w-full h-full object-cover aspect-square grayscale hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" />
              <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-16 h-16 rounded-full glass border border-white/20 flex items-center justify-center text-white backdrop-blur-md">
                   {idx % 2 === 0 ? <Instagram size={24} /> : <Play size={24} fill="white" />}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
