import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useI18n } from '../hooks/useI18n';
import { supabase } from '../lib/supabase';
import type { Companion } from '../types/database';
import { Heart, MessageCircle, Phone, Video, Star, Clock, Shield, Search, Filter, Sparkles } from 'lucide-react';
import { FloatingBlobs, FloatingHearts, ScrollReveal, AnimatedCard, GlowButton } from './Animations';

interface CompanionsPageProps {
  onNavigate: (page: string) => void;
}

const fakeCompanions: Companion[] = [
  {
    id: 'comp-1',
    user_id: 'u-1',
    display_name: 'Meera Aunty',
    specialties: ['Emotional Support', 'Loneliness', 'General'],
    bio: 'A warm and loving mother figure who will listen to you like your own aunty. Perfect for when you miss home-cooked love and caring conversations.',
    is_verified: true,
    is_available: true,
    rating: 4.9,
    total_reviews: 127,
    hourly_rate: 299,
    languages_spoken: ['English', 'Hindi', 'Telugu'],
    created_at: '2025-01-15',
    updated_at: '2025-01-15',
  },
  {
    id: 'comp-2',
    user_id: 'u-2',
    display_name: 'Priya - Like a Daughter',
    specialties: ['Emotional Support', 'Self-esteem', 'Stress'],
    bio: 'A caring daughter-like companion who brings youthful energy and deep empathy. She will check on you, share your worries, and make you feel loved.',
    is_verified: true,
    is_available: true,
    rating: 4.8,
    total_reviews: 89,
    hourly_rate: 249,
    languages_spoken: ['English', 'Hindi', 'Kannada'],
    created_at: '2025-02-10',
    updated_at: '2025-02-10',
  },
  {
    id: 'comp-3',
    user_id: 'u-3',
    display_name: 'Kavitha - Best Friend',
    specialties: ['Relationship', 'Stress', 'General'],
    bio: 'Your virtual best friend who is always there to chat, laugh, cry, and celebrate with you. No judgment, just pure friendship and understanding.',
    is_verified: true,
    is_available: true,
    rating: 4.9,
    total_reviews: 203,
    hourly_rate: 199,
    languages_spoken: ['English', 'Hindi', 'Tamil'],
    created_at: '2025-01-20',
    updated_at: '2025-01-20',
  },
  {
    id: 'comp-4',
    user_id: 'u-4',
    display_name: 'Ananya - Granddaughter',
    specialties: ['Loneliness', 'Grief', 'Emotional Support'],
    bio: 'A sweet granddaughter companion who brings warmth and joy. She will share stories, listen to your life experiences, and make you feel cherished.',
    is_verified: true,
    is_available: true,
    rating: 5.0,
    total_reviews: 56,
    hourly_rate: 199,
    languages_spoken: ['English', 'Telugu', 'Hindi'],
    created_at: '2025-03-05',
    updated_at: '2025-03-05',
  },
  {
    id: 'comp-5',
    user_id: 'u-5',
    display_name: 'Roshni - Sister',
    specialties: ['Self-esteem', 'Relationship', 'Stress'],
    bio: 'A protective and caring sister who always has your back. She will motivate you, support you through tough times, and celebrate your wins.',
    is_verified: true,
    is_available: true,
    rating: 4.7,
    total_reviews: 74,
    hourly_rate: 229,
    languages_spoken: ['English', 'Hindi', 'Marathi'],
    created_at: '2025-02-28',
    updated_at: '2025-02-28',
  },
  {
    id: 'comp-6',
    user_id: 'u-6',
    display_name: 'Lakshmi - Mother Figure',
    specialties: ['Grief', 'Loneliness', 'Emotional Support'],
    bio: 'A nurturing mother figure who provides unconditional love and wisdom. She will comfort you, guide you, and make you feel like you are home.',
    is_verified: true,
    is_available: true,
    rating: 4.9,
    total_reviews: 156,
    hourly_rate: 349,
    languages_spoken: ['English', 'Hindi', 'Tamil', 'Telugu'],
    created_at: '2025-01-01',
    updated_at: '2025-01-01',
  },
];

const companionAvatars = [
  'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
  'https://images.pexels.com/photos/1239295/pexels-photo-1239295.jpeg?auto=compress&cs=tinysrgb&w=200',
  'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200',
  'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=200',
  'https://images.pexels.com/photos/1468379/pexels-photo-1468379.jpeg?auto=compress&cs=tinysrgb&w=200',
  'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=200',
];

const relationshipLabels: Record<string, string> = {
  'comp-1': 'Aunty',
  'comp-2': 'Daughter',
  'comp-3': 'Best Friend',
  'comp-4': 'Granddaughter',
  'comp-5': 'Sister',
  'comp-6': 'Mother Figure',
};

export default function CompanionsPage({ onNavigate }: CompanionsPageProps) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [companions] = useState<Companion[]>(fakeCompanions);
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [bookingModal, setBookingModal] = useState<Companion | null>(null);
  const [bookingSession, setBookingSession] = useState<'text' | 'voice' | 'video'>('text');
  const [bookingLoading, setBookingLoading] = useState(false);

  const filteredCompanions = companions.filter((c) => {
    const matchesSearch = c.display_name.toLowerCase().includes(search.toLowerCase()) || c.bio?.toLowerCase().includes(search.toLowerCase());
    const matchesType = selectedType === 'all' || c.specialties?.includes(selectedType);
    return matchesSearch && matchesType;
  });

  const handleBook = async () => {
    if (!user || !bookingModal) return;
    setBookingLoading(true);
    
    const paymentRef = `SS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const sessionAmount = bookingModal.hourly_rate;
    
    // Save to companion_bookings table (existing)
    await supabase.from('companion_bookings').insert({ 
      user_id: user.id, 
      companion_id: bookingModal.id, 
      session_type: bookingSession, 
      scheduled_at: new Date().toISOString(), 
      duration_minutes: 30, 
      status: 'pending' 
    });

    // Save to companion_call_bookings table (new - for order tracking)
    await supabase.from('companion_call_bookings').insert({
      user_id: user.id,
      companion_id: bookingModal.id,
      companion_name: bookingModal.display_name,
      session_type: bookingSession,
      scheduled_at: new Date().toISOString(),
      duration_minutes: 30,
      amount: sessionAmount,
      status: 'confirmed',
      payment_reference: paymentRef,
      notes: `${bookingSession} session scheduled`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    setBookingModal(null);
    onNavigate('dashboard');
    setBookingLoading(false);
  };

  const specialtyTypes = ['all', 'Emotional Support', 'Loneliness', 'Grief', 'Stress', 'Relationship', 'Self-esteem', 'General'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-fuchsia-50 via-white to-pink-50 pt-20 pb-12 relative">
      <FloatingBlobs />
      <FloatingHearts count={10} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50 border border-pink-100 text-pink-600 text-sm font-medium mb-4">
              <Heart className="w-3.5 h-3.5" fill="currentColor" /> You are never alone
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">{t('companion.title')}</h1>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">{t('companion.subtitle')}</p>
          </div>
        </ScrollReveal>

        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search companions..." className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200/50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-300" />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />
            {specialtyTypes.map((type) => (
              <button key={type} onClick={() => setSelectedType(type)} className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${selectedType === type ? 'bg-pink-500 text-white shadow-lg shadow-pink-200' : 'bg-white/80 text-gray-600 hover:bg-white border border-gray-100'}`}>
                {type === 'all' ? 'All' : type}
              </button>
            ))}
          </div>
        </div>

        {filteredCompanions.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500">No companions available yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompanions.map((companion, i) => (
              <ScrollReveal key={companion.id} delay={i * 0.1}>
                <AnimatedCard className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-6 hover:border-pink-100 hover:shadow-xl transition-all group h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="relative">
                      <img
                        src={companionAvatars[i % companionAvatars.length]}
                        alt={companion.display_name}
                        className="w-14 h-14 rounded-2xl object-cover shadow-lg"
                      />
                      {companion.is_available && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900 text-lg">{companion.display_name}</h3>
                        {companion.is_verified && <Shield className="w-4 h-4 text-emerald-500" />}
                      </div>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-pink-50 text-pink-600 text-xs font-medium mt-1">
                        <Sparkles className="w-3 h-3" /> {relationshipLabels[companion.id] || 'Companion'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-400" fill="currentColor" />
                      <span className="text-sm font-medium text-gray-700">{companion.rating}</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-500 mb-4 line-clamp-3">{companion.bio}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {companion.specialties.slice(0, 3).map((s, j) => (
                      <span key={j} className="px-2.5 py-1 rounded-full bg-fuchsia-50 text-fuchsia-600 text-xs font-medium">{s}</span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Clock className="w-3.5 h-3.5" />
                      <span>INR {companion.hourly_rate}/hr</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {companion.is_verified && <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-medium"><Shield className="w-3 h-3" /> Verified</span>}
                      {companion.is_available && <span className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-medium">{t('companion.available')}</span>}
                    </div>
                  </div>

                  <GlowButton className="w-full mt-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white text-sm font-medium shadow-lg shadow-pink-200 flex items-center justify-center gap-2" onClick={() => setBookingModal(companion)}>
                    <Heart className="w-4 h-4" /> {t('companion.book')}
                  </GlowButton>
                </AnimatedCard>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {bookingModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm"
            onClick={() => setBookingModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={companionAvatars[fakeCompanions.findIndex(c => c.id === bookingModal.id) % companionAvatars.length]}
                  alt={bookingModal.display_name}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Book with {bookingModal.display_name}</h3>
                  <span className="text-xs text-pink-500 font-medium">{relationshipLabels[bookingModal.id] || 'Companion'}</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-6">Choose how you'd like to connect.</p>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { type: 'text' as const, icon: MessageCircle, label: t('companion.text'), color: 'bg-pink-50 text-pink-600 border-pink-200' },
                  { type: 'voice' as const, icon: Phone, label: t('companion.voice'), color: 'bg-fuchsia-50 text-fuchsia-600 border-fuchsia-200' },
                  { type: 'video' as const, icon: Video, label: t('companion.video'), color: 'bg-rose-50 text-rose-600 border-rose-200' },
                ].map((opt) => (
                  <button key={opt.type} onClick={() => setBookingSession(opt.type)} className={`p-4 rounded-xl border-2 text-center transition-all ${bookingSession === opt.type ? `${opt.color} border-current shadow-lg` : 'border-gray-100 bg-gray-50 text-gray-500'}`}>
                    <opt.icon className="w-6 h-6 mx-auto mb-2" /><span className="text-xs font-medium">{opt.label}</span>
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setBookingModal(null)} className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-all">Cancel</button>
                <button onClick={handleBook} disabled={bookingLoading} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white font-medium shadow-lg shadow-pink-200 hover:from-pink-600 hover:to-fuchsia-600 transition-all disabled:opacity-50">{bookingLoading ? 'Booking...' : 'Confirm Booking'}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
