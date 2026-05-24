import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useI18n } from '../hooks/useI18n';
import { supabase } from '../lib/supabase';
import type { Memory } from '../types/database';
import { Heart, MessageCircle, Bookmark, Camera, Plus, TrendingUp, Search } from 'lucide-react';

interface MemoriesPageProps {
  onNavigate: (page: string) => void;
}

export default function MemoriesPage({ onNavigate: _onNavigate }: MemoriesPageProps) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [memories, setMemories] = useState<Memory[]>([]);
  const [trending, setTrending] = useState<Memory[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'trending' | 'mine'>('all');
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newStory, setNewStory] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchMemories = async () => {
      const [allRes, trendRes] = await Promise.all([
        supabase.from('memories').select('*').eq('is_public', true).order('created_at', { ascending: false }).limit(50),
        supabase.from('memories').select('*').eq('is_trending', true).order('likes_count', { ascending: false }).limit(20),
      ]);
      if (allRes.data) setMemories(allRes.data);
      if (trendRes.data) setTrending(trendRes.data);
    };
    fetchMemories();
  }, []);

  const handleCreate = async () => {
    if (!user || !newTitle.trim()) return;
    const { data } = await supabase.from('memories').insert({ user_id: user.id, title: newTitle, story: newStory, is_public: true }).select().maybeSingle();
    if (data) { setMemories((prev) => [data, ...prev]); setNewTitle(''); setNewStory(''); setShowCreate(false); }
  };

  const handleLike = async (memory: Memory) => {
    if (!user) return;
    const { error } = await supabase.from('memory_likes').insert({ user_id: user.id, memory_id: memory.id });
    if (!error) { setMemories((prev) => prev.map((m) => m.id === memory.id ? { ...m, likes_count: m.likes_count + 1 } : m)); }
  };

  const displayMemories = activeTab === 'trending' ? trending : activeTab === 'mine' ? memories.filter(m => m.user_id === user?.id) : memories;
  const filteredMemories = displayMemories.filter(m => m.title.toLowerCase().includes(search.toLowerCase()) || m.story?.toLowerCase().includes(search.toLowerCase()));

  const stockImages = [
    'https://images.pexels.com/photos/794421/pexels-photo-794421.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1400172/pexels-photo-1400172.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/2253870/pexels-photo-2253870.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3735709/pexels-photo-3735709.jpeg?auto=compress&cs=tinysrgb&w=600',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div><h1 className="text-3xl font-bold text-gray-900">{t('memory.title')}</h1><p className="text-gray-500 mt-1">Capture and share your most precious moments.</p></div>
          <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-medium shadow-lg shadow-amber-200 hover:from-amber-600 hover:to-orange-600 transition-all"><Plus className="w-4 h-4" />{t('memory.share')}</button>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="flex gap-2">
            {[
              { id: 'all' as const, label: 'All Memories', icon: Camera },
              { id: 'trending' as const, label: 'Trending', icon: TrendingUp },
              { id: 'mine' as const, label: 'My Memories', icon: Heart },
            ].map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-amber-500 text-white shadow-lg shadow-amber-200' : 'bg-white/80 text-gray-600 hover:bg-white border border-gray-100'}`}>
                <tab.icon className="w-4 h-4" />{tab.label}
              </button>
            ))}
          </div>
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search memories..." className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/80 border border-gray-200/50 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-300" />
          </div>
        </div>
        {filteredMemories.length === 0 ? (
          <div className="text-center py-16"><Camera className="w-16 h-16 text-gray-200 mx-auto mb-4" /><p className="text-gray-500">No memories yet. Share your first one!</p></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMemories.map((memory, i) => (
              <div key={memory.id} className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all group">
                <div className="relative h-48 overflow-hidden">
                  <img src={(memory.media_urls as string[])?.[0] || stockImages[i % stockImages.length]} alt={memory.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {memory.is_trending && <span className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500 text-white text-xs font-medium shadow-lg"><TrendingUp className="w-3 h-3" /> Trending</span>}
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-gray-900 mb-2">{memory.title}</h3>
                  {memory.story && <p className="text-sm text-gray-500 mb-4 line-clamp-2">{memory.story}</p>}
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-4">
                      <button onClick={() => handleLike(memory)} className="flex items-center gap-1.5 text-gray-400 hover:text-rose-500 transition-colors"><Heart className="w-4 h-4" /><span className="text-xs">{memory.likes_count}</span></button>
                      <button className="flex items-center gap-1.5 text-gray-400 hover:text-sky-500 transition-colors"><MessageCircle className="w-4 h-4" /><span className="text-xs">{memory.comments_count}</span></button>
                    </div>
                    <button className="text-gray-400 hover:text-amber-500 transition-colors"><Bookmark className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">{t('memory.share')}</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Title</label>
                <input type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-50/80 border border-gray-200/50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-300" placeholder="Give your memory a title" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Story</label>
                <textarea value={newStory} onChange={(e) => setNewStory(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-50/80 border border-gray-200/50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-300 resize-none" rows={4} placeholder="Share the story behind this memory..." />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowCreate(false)} className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-all">Cancel</button>
              <button onClick={handleCreate} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-medium shadow-lg shadow-amber-200 hover:from-amber-600 hover:to-orange-600 transition-all">Share</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
