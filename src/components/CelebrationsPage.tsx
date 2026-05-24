import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabase';
import type { Celebration } from '../types/database';
import { Gift, Plus, Calendar, DollarSign, MapPin, Search, Filter, Heart, Sparkles, Brain, Clock, CheckCircle, Star, Trash2, Edit3, Eye, TrendingUp, Users, RefreshCw, X, ChevronDown, ChevronUp, Zap, Target, Music, Camera, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CelebrationsPageProps {
  onNavigate: (page: string) => void;
}

const celebrationEmojis: Record<string, string> = {
  birthday: '🎂', anniversary: '💕', proposal: '💍',
  festival: '🎉', achievement: '🏆', romantic: '🌹', other: '✨'
};

const statusColors: Record<string, string> = {
  planning: 'bg-amber-50 text-amber-600 border-amber-200',
  confirmed: 'bg-sky-50 text-sky-600 border-sky-200',
  in_progress: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  completed: 'bg-gray-50 text-gray-600 border-gray-200',
  cancelled: 'bg-red-50 text-red-600 border-red-200',
};

const types = ['all', 'birthday', 'anniversary', 'proposal', 'festival', 'achievement', 'romantic', 'other'];

// --- AI Plan Generator (uses Claude API) ---
async function generateAIPlanWithClaude(celebration: Celebration): Promise<Record<string, unknown>> {
  const prompt = `You are an expert celebration planner. Generate a detailed, creative, and personalized celebration plan for the following event.

Event Details:
- Type: ${celebration.celebration_type}
- Title: ${celebration.title}
- For: ${celebration.receiver_name}
- Budget: INR ${celebration.budget}
- Date: ${celebration.event_date}
- Notes: ${celebration.notes || 'None'}

Respond ONLY with a valid JSON object (no markdown, no backticks) with exactly these fields:
{
  "theme": "Creative theme name",
  "tagline": "A short emotional tagline",
  "decorations": ["item1", "item2", "item3", "item4", "item5"],
  "gifts": ["gift1", "gift2", "gift3", "gift4"],
  "music": ["song/playlist 1", "song/playlist 2", "song/playlist 3"],
  "activities": ["activity1", "activity2", "activity3"],
  "foodDrinks": ["item1", "item2", "item3"],
  "timeline": ["time - event1", "time - event2", "time - event3", "time - event4", "time - event5", "time - event6"],
  "budgetBreakdown": {"decorations": number, "food": number, "gifts": number, "entertainment": number, "misc": number},
  "personalTouch": "A specific personalized tip for ${celebration.receiver_name}",
  "surpriseElement": "One unexpected wow moment idea",
  "vendorTips": ["tip1", "tip2"],
  "estimatedGuests": number,
  "mood": "romantic | joyful | festive | professional | intimate"
}`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }],
      }),
    });
    const data = await response.json();
    const text = data.content?.map((c: { type: string; text?: string }) => c.text || '').join('') || '';
    const clean = text.replace(/```json|```/g, '').trim();
    return JSON.parse(clean);
  } catch {
    // Fallback static plan
    return {
      theme: `${celebration.celebration_type.charAt(0).toUpperCase() + celebration.celebration_type.slice(1)} Extravaganza`,
      tagline: `A celebration ${celebration.receiver_name} will never forget`,
      decorations: ['Balloon arch', 'LED fairy lights', 'Photo wall', 'Custom banner', 'Flower arrangements'],
      gifts: ['Personalized keepsake', 'Gift hamper', 'Celebration cake', 'Memory card'],
      music: ['Favorite songs playlist', 'Celebration classics', 'Surprise DJ set'],
      activities: ['Group games', 'Photo booth', 'Memory sharing circle'],
      foodDrinks: ['Custom cake', 'Snack platters', 'Welcome drinks'],
      timeline: ['5:00 PM - Setup begins', '6:30 PM - Guests arrive', '7:00 PM - Surprise reveal', '7:30 PM - Cake cutting', '8:00 PM - Games & fun', '9:00 PM - Dinner & music'],
      budgetBreakdown: { decorations: Math.round(celebration.budget * 0.25), food: Math.round(celebration.budget * 0.25), gifts: Math.round(celebration.budget * 0.3), entertainment: Math.round(celebration.budget * 0.1), misc: Math.round(celebration.budget * 0.1) },
      personalTouch: `Add a framed photo collage of your favorite memories with ${celebration.receiver_name}`,
      surpriseElement: 'A flash mob or surprise video message from distant friends and family',
      vendorTips: ['Book vendors at least 2 weeks in advance', 'Always confirm day-before'],
      estimatedGuests: 20,
      mood: 'joyful',
    };
  }
}

// --- AI Plan Display Component ---
function AIPlanDisplay({ plan, onClose }: { plan: Record<string, unknown>; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>('timeline');
  const budget = plan.budgetBreakdown as Record<string, number> | undefined;
  const totalBudget = budget ? Object.values(budget).reduce((a, b) => a + b, 0) : 0;

  const sections = [
    { key: 'timeline', label: 'Event Timeline', icon: Clock, items: plan.timeline as string[] },
    { key: 'decorations', label: 'Decorations', icon: Sparkles, items: plan.decorations as string[] },
    { key: 'gifts', label: 'Gift Ideas', icon: Gift, items: plan.gifts as string[] },
    { key: 'music', label: 'Music', icon: Music, items: plan.music as string[] },
    { key: 'activities', label: 'Activities', icon: Zap, items: plan.activities as string[] },
    { key: 'foodDrinks', label: 'Food & Drinks', icon: Star, items: plan.foodDrinks as string[] },
    { key: 'vendorTips', label: 'Vendor Tips', icon: Target, items: plan.vendorTips as string[] },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl my-8"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-500 to-pink-500 rounded-t-3xl p-6 text-white relative">
          <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-5 h-5" />
            <span className="text-sm font-medium opacity-90">AI-Generated Plan</span>
          </div>
          <h2 className="text-2xl font-bold">{plan.theme as string}</h2>
          <p className="text-pink-100 text-sm mt-1 italic">"{plan.tagline as string}"</p>
          <div className="flex items-center gap-4 mt-3">
            <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium capitalize">{plan.mood as string} mood</span>
            <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium">~{plan.estimatedGuests as number} guests</span>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {/* Personal Touch & Surprise */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-pink-50 rounded-2xl p-4 border border-pink-100">
              <div className="flex items-center gap-2 mb-2">
                <Heart className="w-4 h-4 text-pink-500" fill="currentColor" />
                <span className="text-xs font-semibold text-pink-700 uppercase tracking-wide">Personal Touch</span>
              </div>
              <p className="text-gray-700 text-sm">{plan.personalTouch as string}</p>
            </div>
            <div className="bg-fuchsia-50 rounded-2xl p-4 border border-fuchsia-100">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-fuchsia-500" />
                <span className="text-xs font-semibold text-fuchsia-700 uppercase tracking-wide">Surprise Element</span>
              </div>
              <p className="text-gray-700 text-sm">{plan.surpriseElement as string}</p>
            </div>
          </div>

          {/* Budget Breakdown */}
          {budget && (
            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <div className="flex items-center gap-2 mb-3">
                <DollarSign className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-semibold text-gray-700">Budget Breakdown — INR {totalBudget.toLocaleString()}</span>
              </div>
              <div className="space-y-2">
                {Object.entries(budget).map(([key, val]) => (
                  <div key={key} className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 w-24 capitalize">{key}</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-rose-400 to-pink-500 h-full rounded-full"
                        style={{ width: `${Math.round((val / totalBudget) * 100)}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-gray-700 w-16 text-right">₹{val.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Collapsible Sections */}
          {sections.map((s) => (
            <div key={s.key} className="border border-gray-100 rounded-2xl overflow-hidden">
              <button
                className="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors"
                onClick={() => setExpanded(expanded === s.key ? null : s.key)}
              >
                <div className="flex items-center gap-2">
                  <s.icon className="w-4 h-4 text-rose-400" />
                  <span className="text-sm font-semibold text-gray-800">{s.label}</span>
                  <span className="text-xs text-gray-400">({s.items?.length || 0} items)</span>
                </div>
                {expanded === s.key ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>
              <AnimatePresence>
                {expanded === s.key && (
                  <motion.div
                    initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <ul className="px-4 pb-4 space-y-1.5 bg-gray-50 border-t border-gray-100">
                      {s.items?.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 py-1">
                          <CheckCircle className="w-3.5 h-3.5 text-rose-400 mt-0.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

// --- Status Update Modal ---
function StatusModal({ celebration, onClose, onUpdate }: { celebration: Celebration; onClose: () => void; onUpdate: (id: string, status: string) => void }) {
  const statuses = ['planning', 'confirmed', 'in_progress', 'completed', 'cancelled'];
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm">
        <h3 className="font-semibold text-gray-900 mb-4">Update Status</h3>
        <div className="space-y-2">
          {statuses.map((s) => (
            <button key={s} onClick={() => { onUpdate(celebration.id, s); onClose(); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${celebration.status === s ? statusColors[s] + ' border-2' : 'border-gray-100 hover:bg-gray-50'}`}>
              {s.replace('_', ' ').charAt(0).toUpperCase() + s.replace('_', ' ').slice(1)}
            </button>
          ))}
        </div>
        <button onClick={onClose} className="mt-4 w-full text-center text-sm text-gray-400 hover:text-gray-600">Cancel</button>
      </motion.div>
    </motion.div>
  );
}

export default function CelebrationsPage({ onNavigate }: CelebrationsPageProps) {
  const { user } = useAuth();
  const [celebrations, setCelebrations] = useState<Celebration[]>([]);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState<'date' | 'budget' | 'status'>('date');
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [viewPlan, setViewPlan] = useState<Record<string, unknown> | null>(null);
  const [statusModal, setStatusModal] = useState<Celebration | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const fetchCelebrations = async () => {
    if (!user) return;
    const { data } = await supabase.from('celebrations').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
    if (data) setCelebrations(data);
  };

  useEffect(() => { fetchCelebrations(); }, [user]);

  const handleGenerateAIPlan = async (c: Celebration) => {
    setLoadingPlan(c.id);
    const plan = await generateAIPlanWithClaude(c);
    // Save plan to DB
    await supabase.from('celebrations').update({ ai_plan: plan }).eq('id', c.id);
    setCelebrations(prev => prev.map(cel => cel.id === c.id ? { ...cel, ai_plan: plan } : cel));
    setViewPlan(plan);
    setLoadingPlan(null);
  };

  const handleUpdateStatus = async (id: string, status: string) => {
    await supabase.from('celebrations').update({ status }).eq('id', id);
    setCelebrations(prev => prev.map(c => c.id === id ? { ...c, status: status as Celebration['status'] } : c));
  };

  const handleDelete = async (id: string) => {
    await supabase.from('celebrations').delete().eq('id', id);
    setCelebrations(prev => prev.filter(c => c.id !== id));
    setDeleteConfirm(null);
  };

  let filtered = celebrations.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.receiver_name.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === 'all' || c.celebration_type === filterType;
    const matchesStatus = filterStatus === 'all' || c.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'date') return new Date(a.event_date).getTime() - new Date(b.event_date).getTime();
    if (sortBy === 'budget') return b.budget - a.budget;
    return a.status.localeCompare(b.status);
  });

  const stats = {
    total: celebrations.length,
    upcoming: celebrations.filter(c => new Date(c.event_date) > new Date() && c.status !== 'cancelled').length,
    completed: celebrations.filter(c => c.status === 'completed').length,
    totalBudget: celebrations.reduce((sum, c) => sum + c.budget, 0),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50 pt-20 pb-12">
      <AnimatePresence>
        {viewPlan && <AIPlanDisplay plan={viewPlan} onClose={() => setViewPlan(null)} />}
        {statusModal && <StatusModal celebration={statusModal} onClose={() => setStatusModal(null)} onUpdate={handleUpdateStatus} />}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Celebrations</h1>
            <p className="text-gray-500 mt-1">Manage, plan, and track all your celebrations with AI.</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={fetchCelebrations} className="p-2.5 rounded-xl border border-gray-200 text-gray-500 hover:bg-white hover:shadow transition-all" title="Refresh">
              <RefreshCw className="w-4 h-4" />
            </button>
            <button onClick={() => onNavigate('new-celebration')} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-medium shadow-lg shadow-rose-200 hover:from-rose-600 hover:to-pink-600 transition-all">
              <Plus className="w-4 h-4" /> New Celebration
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total', value: stats.total, icon: Gift, color: 'text-rose-500', bg: 'bg-rose-50' },
            { label: 'Upcoming', value: stats.upcoming, icon: Calendar, color: 'text-sky-500', bg: 'bg-sky-50' },
            { label: 'Completed', value: stats.completed, icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50' },
            { label: 'Total Budget', value: `₹${(stats.totalBudget / 1000).toFixed(0)}k`, icon: TrendingUp, color: 'text-fuchsia-500', bg: 'bg-fuchsia-50' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-gray-100 shadow-sm">
              <div className={`w-8 h-8 rounded-lg ${s.bg} flex items-center justify-center mb-2`}>
                <s.icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{s.value}</p>
              <p className="text-gray-400 text-xs mt-0.5">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-100 p-4 mb-6 space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search celebrations..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200/50 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-300" />
            </div>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'date' | 'budget' | 'status')}
              className="px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200/50 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-rose-300">
              <option value="date">Sort by Date</option>
              <option value="budget">Sort by Budget</option>
              <option value="status">Sort by Status</option>
            </select>
            <div className="flex gap-1">
              <button onClick={() => setView('grid')} className={`p-2.5 rounded-lg border transition-all ${view === 'grid' ? 'bg-rose-50 border-rose-200 text-rose-600' : 'border-gray-200 text-gray-400'}`}>
                <Camera className="w-4 h-4" />
              </button>
              <button onClick={() => setView('list')} className={`p-2.5 rounded-lg border transition-all ${view === 'list' ? 'bg-rose-50 border-rose-200 text-rose-600' : 'border-gray-200 text-gray-400'}`}>
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-xs text-gray-400">Type:</span>
            </div>
            {types.map((type) => (
              <button key={type} onClick={() => setFilterType(type)}
                className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${filterType === type ? 'bg-rose-500 text-white shadow-lg shadow-rose-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {type === 'all' ? 'All Types' : `${celebrationEmojis[type] || ''} ${type.charAt(0).toUpperCase() + type.slice(1)}`}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs text-gray-400 self-center">Status:</span>
            {['all', 'planning', 'confirmed', 'in_progress', 'completed', 'cancelled'].map((s) => (
              <button key={s} onClick={() => setFilterStatus(s)}
                className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${filterStatus === s ? 'bg-rose-500 text-white shadow-lg shadow-rose-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {s === 'all' ? 'All Status' : s.replace('_', ' ').charAt(0).toUpperCase() + s.replace('_', ' ').slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-400 mb-4">{filtered.length} celebration{filtered.length !== 1 ? 's' : ''} found</p>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Gift className="w-10 h-10 text-rose-300" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No celebrations found</h3>
            <p className="text-gray-400 text-sm mb-6">Start planning something special for someone you love.</p>
            <button onClick={() => onNavigate('new-celebration')}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-medium shadow-lg shadow-rose-200 hover:from-rose-600 hover:to-pink-600 transition-all">
              Create Your First Celebration
            </button>
          </div>
        ) : (
          <div className={view === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            <AnimatePresence>
              {filtered.map((c, i) => (
                <motion.div key={c.id}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  className={`bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 hover:shadow-xl transition-all group ${view === 'list' ? 'flex items-center gap-4 p-4' : 'p-6'}`}
                >
                  {view === 'list' ? (
                    <>
                      <span className="text-3xl flex-shrink-0">{celebrationEmojis[c.celebration_type] || '✨'}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <h3 className="font-semibold text-gray-900 text-sm truncate">{c.title}</h3>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium border flex-shrink-0 ${statusColors[c.status]}`}>{c.status.replace('_', ' ')}</span>
                        </div>
                        <p className="text-xs text-gray-400">For {c.receiver_name} · {new Date(c.event_date).toLocaleDateString()} · ₹{c.budget.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {c.ai_plan && Object.keys(c.ai_plan).length > 0 && (
                          <button onClick={() => setViewPlan(c.ai_plan as Record<string, unknown>)} className="p-2 rounded-lg bg-rose-50 text-rose-500 hover:bg-rose-100 transition-colors" title="View AI Plan">
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button onClick={() => handleGenerateAIPlan(c)} disabled={loadingPlan === c.id} className="p-2 rounded-lg bg-fuchsia-50 text-fuchsia-500 hover:bg-fuchsia-100 transition-colors disabled:opacity-50" title="Generate AI Plan">
                          {loadingPlan === c.id ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Brain className="w-3.5 h-3.5" />}
                        </button>
                        <button onClick={() => setStatusModal(c)} className="p-2 rounded-lg bg-sky-50 text-sky-500 hover:bg-sky-100 transition-colors" title="Update Status">
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => setDeleteConfirm(c.id)} className="p-2 rounded-lg bg-red-50 text-red-400 hover:bg-red-100 transition-colors" title="Delete">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-3xl">{celebrationEmojis[c.celebration_type] || '✨'}</span>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${statusColors[c.status]}`}>{c.status.replace('_', ' ')}</span>
                      </div>
                      <h3 className="font-semibold text-gray-900 text-lg mb-1">{c.title}</h3>
                      <div className="space-y-1.5 mb-4">
                        <div className="flex items-center gap-2 text-sm text-gray-500"><Heart className="w-3.5 h-3.5 text-rose-400" />For {c.receiver_name}</div>
                        <div className="flex items-center gap-2 text-sm text-gray-500"><Calendar className="w-3.5 h-3.5" />{new Date(c.event_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                        <div className="flex items-center gap-2 text-sm text-gray-500"><DollarSign className="w-3.5 h-3.5" />INR {c.budget.toLocaleString()}</div>
                        {c.receiver_address && <div className="flex items-center gap-2 text-sm text-gray-500"><MapPin className="w-3.5 h-3.5" />{c.receiver_address.substring(0, 35)}...</div>}
                      </div>

                      {/* Days Countdown */}
                      {(() => {
                        const days = Math.ceil((new Date(c.event_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                        if (days > 0 && c.status !== 'cancelled') return (
                          <div className="mb-4 px-3 py-2 bg-rose-50 rounded-xl flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-rose-400" />
                            <span className="text-xs font-medium text-rose-600">{days} day{days !== 1 ? 's' : ''} to go!</span>
                          </div>
                        );
                        return null;
                      })()}

                      {/* Action Buttons */}
                      <div className="pt-3 border-t border-gray-100 flex items-center gap-2 flex-wrap">
                        {c.ai_plan && Object.keys(c.ai_plan).length > 0 ? (
                          <button onClick={() => setViewPlan(c.ai_plan as Record<string, unknown>)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 text-rose-600 text-xs font-medium hover:bg-rose-100 transition-colors">
                            <Eye className="w-3 h-3" /> View AI Plan
                          </button>
                        ) : null}
                        <button onClick={() => handleGenerateAIPlan(c)} disabled={loadingPlan === c.id}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-fuchsia-50 text-fuchsia-600 text-xs font-medium hover:bg-fuchsia-100 transition-colors disabled:opacity-50">
                          {loadingPlan === c.id ? <><RefreshCw className="w-3 h-3 animate-spin" /> Planning...</> : <><Brain className="w-3 h-3" /> {c.ai_plan && Object.keys(c.ai_plan).length > 0 ? 'Regenerate' : 'AI Plan'}</>}
                        </button>
                        <button onClick={() => setStatusModal(c)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 text-sky-600 text-xs font-medium hover:bg-sky-100 transition-colors">
                          <Edit3 className="w-3 h-3" /> Status
                        </button>
                        <button onClick={() => setDeleteConfirm(c.id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 text-red-500 text-xs font-medium hover:bg-red-100 transition-colors ml-auto">
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Delete Confirm */}
                      <AnimatePresence>
                        {deleteConfirm === c.id && (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                            className="mt-3 pt-3 border-t border-red-100">
                            <p className="text-xs text-red-600 mb-2">Delete this celebration? This cannot be undone.</p>
                            <div className="flex gap-2">
                              <button onClick={() => handleDelete(c.id)} className="px-3 py-1.5 rounded-lg bg-red-500 text-white text-xs font-medium hover:bg-red-600 transition-colors">Yes, Delete</button>
                              <button onClick={() => setDeleteConfirm(null)} className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-600 text-xs font-medium hover:bg-gray-200 transition-colors">Cancel</button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* AI Mode Banner */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="mt-12 bg-gradient-to-r from-rose-500 to-pink-500 rounded-3xl p-6 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            {[...Array(20)].map((_, i) => <div key={i} className="absolute text-white text-2xl" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}>✨</div>)}
          </div>
          <div className="relative">
            <Brain className="w-8 h-8 mx-auto mb-3 opacity-90" />
            <h3 className="text-xl font-bold mb-2">AI Celebration Planning Mode</h3>
            <p className="text-pink-100 text-sm mb-4 max-w-lg mx-auto">Click "AI Plan" on any celebration card to get a full AI-powered event plan including timeline, decorations, gifts, music, budget breakdown, and a personalized surprise element!</p>
            <div className="flex items-center justify-center gap-6 text-sm">
              {[{ icon: Clock, label: 'Timeline' }, { icon: Gift, label: 'Gifts' }, { icon: Music, label: 'Music' }, { icon: Users, label: 'Vendors' }, { icon: Star, label: 'Surprise' }].map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-pink-100">
                  <item.icon className="w-4 h-4" /><span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
