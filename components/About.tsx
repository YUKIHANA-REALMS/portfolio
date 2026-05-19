'use client';

import React from 'react';
import { motion } from 'motion/react';
import { MapPin, GraduationCap, Calendar, User } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-navy-glow/20 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden glass border-2 border-navy/20">
              <img 
                src="https://picsum.photos/seed/aryan-portrait/800/1000" 
                alt="Aryan Dwivedi" 
                className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
              />
            </div>
            {/* Absolute element behind */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border border-yellow-accent/20 rounded-3xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-black mb-12 tracking-tighter uppercase">
              THE STORY <br /><span className="text-navy">SO FAR</span>
            </h2>
            
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-10 font-medium">
                I am a 16-year-old creative soul born on February 27, 2010. 
                Based in the historic city of <span className="text-yellow-accent font-bold">Rewa</span>, Madhya Pradesh—famed as the &quot;Land of White Tigers,&quot; 
                I blend technology with visual storytelling. 
                Currently navigating my 10th-grade journey at Geeta Jyoti School, 
                I focus my energy on building digital products and capturing the world through my lens.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {[
                { icon: <User className="text-navy" size={20} />, label: "Identity", value: "Aryan Dwivedi" },
                { icon: <Calendar className="text-navy" size={20} />, label: "Born", value: "27.02.2010" },
                { icon: <MapPin className="text-navy" size={20} />, label: "Base", value: "Rewa, India" },
                { icon: <GraduationCap className="text-navy" size={20} />, label: "Status", value: "10th Class" },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <p className="text-[10px] uppercase tracking-[0.2em] text-yellow-accent font-black">{item.label}</p>
                  </div>
                  <p className="text-sm font-display font-bold text-white tracking-tight">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
