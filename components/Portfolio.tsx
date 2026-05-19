'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Code, Layers, FileText } from 'lucide-react';

const CATEGORIES = ["Projects", "Upcoming", "Resources"];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("Projects");

  const projects = [
    { title: "Personal Portfolio", desc: "A premium glassmorphism site.", link: "#", tags: ["Next.js", "Firebase"], category: "Projects" },
    { title: "Game Hosting Panel", desc: "Custom server management UI.", link: "#", tags: ["Node.js", "Docker"], category: "Upcoming" },
    { title: "Cinematography Assets", desc: "Download high quality LUTs.", link: "#", tags: ["Resources", "Color"], category: "Resources" },
  ];

  return (
    <section id="projects" className="py-24 bg-black">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-display font-black text-outline uppercase mb-12">
          CREATIVE <span className="text-white">ARCHIVE</span>
        </h2>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-24">
          <div className="glass p-1.5 rounded-full border border-white/10 flex gap-1">
            {CATEGORIES.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-10 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeTab === tab ? "bg-white text-black shadow-lg" : "text-gray-500 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="wait">
            {projects.filter(p => p.category === activeTab).map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-10 rounded-[3rem] border border-white/5 text-left group hover:border-yellow-accent/20 transition-all duration-500 h-full flex flex-col"
              >
                <div className="flex justify-between items-start mb-10">
                  <div className="p-5 bg-white/5 rounded-3xl border border-white/10 group-hover:bg-yellow-accent group-hover:text-black transition-all">
                    {activeTab === "Projects" ? <Code size={22} /> : activeTab === "Upcoming" ? <Layers size={22} /> : <FileText size={22} />}
                  </div>
                  <div className="w-10 h-10 flex items-center justify-center rounded-full glass border border-white/10 group-hover:bg-white group-hover:text-black transition-all">
                    <ExternalLink size={16} />
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-2xl font-display font-black mb-4 tracking-tight uppercase">{item.title}</h3>
                  <p className="text-gray-500 text-sm mb-10 leading-relaxed font-medium">{item.desc}</p>
                </div>
                
                <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
                  {item.tags.map(tag => (
                    <span key={tag} className="text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1 bg-white/5 rounded-md text-gray-400">
                      #{tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
