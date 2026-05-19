'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Disc as Discord, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-[#05070A] pt-32 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-24 items-start mb-32">
          <div>
            <h2 className="text-5xl md:text-8xl font-display font-black leading-[0.8] mb-12 tracking-tighter">
              READY TO <span className="text-navy">ELEVATE</span><br />
              YOUR <span className="text-yellow-accent">BRAND?</span>
            </h2>
            <div className="flex gap-4">
              <a href="https://instagram.com/aryan.dw27" target="_blank" className="p-5 glass rounded-3xl border border-white/10 hover:border-yellow-accent transition-colors group">
                <Instagram size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="p-5 glass rounded-3xl border border-white/10 hover:border-navy transition-colors group">
                <Discord size={20} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          <div className="glass p-12 rounded-[4rem] border border-white/5 relative group overflow-hidden">
             <div className="absolute -top-12 -right-12 w-48 h-48 bg-yellow-accent/10 blur-[60px] group-hover:bg-yellow-accent/20 transition-colors" />
             <div className="absolute top-10 right-10">
               <ArrowUpRight size={32} className="text-white/10 group-hover:text-yellow-accent transition-colors" />
             </div>
             <p className="text-[10px] font-bold tracking-[0.3em] text-yellow-accent mb-6 uppercase">Service Catalog</p>
             <h3 className="text-3xl font-display font-bold mb-4 tracking-tight">Need a professional<br />portfolio?</h3>
             <p className="text-gray-500 text-sm mb-12 max-w-xs leading-relaxed">
                Connect with me to build a unique visual identity and a cutting-edge web presence.
             </p>
             <div className="flex flex-col gap-1">
                <p className="text-sm font-mono opacity-40 uppercase tracking-widest">Pricing Model</p>
                <div className="flex items-baseline gap-3">
                   <span className="text-5xl font-display font-black text-white italic">₹1000+</span>
                   <span className="text-gray-600 font-mono text-xs">/ $10.35</span>
                </div>
             </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-10 pt-12 border-t border-white/5">
          <p className="text-[10px] font-mono tracking-widest text-gray-700 uppercase">
            © 2026 ARYAN DWIVEDI // REWA, MP, INDIA
          </p>
          <div className="flex gap-12 text-[10px] font-bold tracking-[0.2em] text-gray-500 uppercase">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Discord</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 text-[10px] opacity-40 font-mono tracking-widest uppercase hidden md:block">
        Starting from ₹1000 / $10.35
      </div>
    </footer>
  );
}
