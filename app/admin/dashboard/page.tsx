'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  FolderPlus, 
  Settings as SettingsIcon, 
  LogOut, 
  Plus, 
  Trash2, 
  Edit,
  Grid
} from 'lucide-react';
import { motion } from 'motion/react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('projects');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const session = localStorage.getItem('admin_session');
    if (!session) {
      router.push('/admin');
    } else {
      // Use a timeout or next tick if necessary, or just rely on initial state
      // but here we just want to ensure it only happens once.
      setIsAuthenticated(true);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('admin_session');
    router.push('/admin');
  };

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:flex-row font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-64 glass border-r border-white/5 p-6 flex flex-col">
        <div className="mb-12">
          <h2 className="text-xl font-display font-black tracking-tighter">ARYAN<br/>DASHBOARD</h2>
        </div>

        <nav className="flex-1 space-y-2">
            {[
                { id: 'projects', icon: <FolderPlus size={18} />, label: 'Projects' },
                { id: 'gallery', icon: <Grid size={18} />, label: 'Gallery' },
                { id: 'resources', icon: <Plus size={18} />, label: 'Resources' },
                { id: 'settings', icon: <SettingsIcon size={18} />, label: 'Settings' },
            ].map((item) => (
                <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold transition-all ${
                        activeTab === item.id ? "bg-white text-black glow-yellow" : "text-gray-500 hover:text-white"
                    }`}
                >
                    {item.icon}
                    {item.label}
                </button>
            ))}
        </nav>

        <button 
            onClick={handleLogout}
            className="flex items-center gap-4 px-6 py-4 text-red-500 font-bold text-sm hover:bg-red-500/10 rounded-2xl transition-all"
        >
            <LogOut size={18} />
            Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
            <div>
                <h1 className="text-3xl font-display font-bold uppercase">{activeTab}</h1>
                <p className="text-gray-500 text-sm">Manage your portfolio content here.</p>
            </div>
            
            <button className="bg-navy text-white px-6 py-3 rounded-xl flex items-center gap-2 font-bold text-sm glow-navy hover:scale-105 transition-all">
                <Plus size={18} />
                ADD NEW
            </button>
        </header>

        {activeTab === 'projects' && (
            <div className="grid gap-6">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="glass p-6 rounded-3xl border border-white/10 flex justify-between items-center group">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 bg-white/5 rounded-2xl overflow-hidden">
                                <img src={`https://picsum.photos/seed/${i}/200`} alt="" className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Project Title {i}</h3>
                                <p className="text-gray-500 text-sm">Web Development | Next.js</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                             <button className="p-3 bg-white/5 rounded-xl hover:bg-yellow-accent hover:text-black transition-all">
                                <Edit size={16} />
                             </button>
                             <button className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all">
                                <Trash2 size={16} />
                             </button>
                        </div>
                    </div>
                ))}
            </div>
        )}

        {activeTab === 'settings' && (
            <div className="max-w-2xl bg-white/5 p-10 rounded-[3rem] border border-white/10">
                <form className="space-y-8">
                    <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Hero Background Image URL</label>
                        <input type="text" className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-sm focus:border-navy transition-all" placeholder="https://..." />
                    </div>
                    <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Hero Headline (Outline)</label>
                        <input type="text" className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-sm focus:border-navy transition-all" defaultValue="CREATIVE DEVELOPER" />
                    </div>
                    <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">About Me Content</label>
                        <textarea rows={6} className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-sm focus:border-navy transition-all resize-none" defaultValue="I am 16 years old..." />
                    </div>
                    
                    <button type="submit" className="w-full bg-white text-black font-black py-4 rounded-2xl hover:bg-yellow-accent glow-yellow transition-all uppercase tracking-widest">
                        Save Changes
                    </button>
                </form>
            </div>
        )}

        {activeTab !== 'projects' && activeTab !== 'settings' && (
            <div className="h-64 glass rounded-[3rem] border border-dashed border-white/20 flex flex-col items-center justify-center text-center p-12">
                <FolderPlus size={48} className="text-white/10 mb-6" />
                <p className="text-gray-500 font-medium italic">Content module coming soon or under maintenance.</p>
            </div>
        )}
      </main>
    </div>
  );
}
