import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarRange, Camera, Clock3, Gift, Heart, MapPin, Music2, Palette, PartyPopper, PhoneCall, ShieldCheck, Sparkles, Star, Ticket, Users, Waves } from 'lucide-react';
import QRCode from 'qrcode';
import { useI18n } from '../hooks/useI18n';

interface EventPlanningPageProps {
  onNavigate: (page: string) => void;
  selectedEvent: string;
}

type EventKey = 'birthday' | 'anniversary' | 'proposal' | 'festival' | 'surprise-gift' | 'friendship' | 'farewell' | 'graduation' | 'romantic';

type BookingDetails = {
  bookingId: string;
  message: string;
  whatsappMessage: string;
  qrDataUrl: string;
};

const eventCatalog: Record<EventKey, { emoji: string; title: string; accent: string; hero: string; description: string; image: string }> = {
  birthday: {
    emoji: '🎂',
    title: 'Birthday',
    accent: 'from-pink-500 to-fuchsia-500',
    hero: 'A joyful celebration packed with glow, cake, and heartfelt surprises.',
    description: 'Personalize the day with golden lights, a favorite song list, and a sweet memory corner.',
    image: 'https://images.pexels.com/photos/3137071/pexels-photo-3137071.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  anniversary: {
    emoji: '💕',
    title: 'Anniversary',
    accent: 'from-rose-500 to-pink-500',
    hero: 'A tender celebration of love, milestones, and meaningful memories.',
    description: 'Pair romantic lighting, a custom photo wall, and a playlist built around your story.',
    image: 'https://images.pexels.com/photos/556669/pexels-photo-556669.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  proposal: {
    emoji: '💍',
    title: 'Proposal',
    accent: 'from-purple-500 to-fuchsia-500',
    hero: 'A private moment of wonder with a magical atmosphere and emotional reveal.',
    description: 'Plan the setting, the surprise sequence, and the perfect soundtrack to make it unforgettable.',
    image: 'https://images.pexels.com/photos/2253879/pexels-photo-2253879.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  festival: {
    emoji: '🎉',
    title: 'Festival Celebration',
    accent: 'from-amber-500 to-orange-500',
    hero: 'A vibrant celebration full of color, food, and joy.',
    description: 'Use cultural decor, a welcoming entry, and a high-energy playlist for the full effect.',
    image: 'https://images.pexels.com/photos/1387174/pexels-photo-1387174.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  'surprise-gift': {
    emoji: '🎁',
    title: 'Surprise Gift',
    accent: 'from-cyan-500 to-sky-500',
    hero: 'A delightful surprise that feels thoughtful, magical, and unique.',
    description: 'Mix a personalized keepsake with low-cost box styling and a heartfelt message.',
    image: 'https://images.pexels.com/photos/5874627/pexels-photo-5874627.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  friendship: {
    emoji: '🤝',
    title: 'Friendship Celebration',
    accent: 'from-emerald-500 to-teal-500',
    hero: 'A warm gathering that turns shared memories into new traditions.',
    description: 'Add photo booths, playful games, and a playlist that captures your shared inside jokes.',
    image: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  farewell: {
    emoji: '🌿',
    title: 'Farewell',
    accent: 'from-slate-500 to-gray-500',
    hero: 'A graceful goodbye filled with gratitude and hopeful wishes.',
    description: 'Use a calm palette, a soft message wall, and a gentle soundtrack to farewell with love.',
    image: 'https://images.pexels.com/photos/160107/pexels-photo-160107.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  graduation: {
    emoji: '🎓',
    title: 'Graduation',
    accent: 'from-indigo-500 to-violet-500',
    hero: 'A milestone celebration that shines with pride, gratitude, and bright energy.',
    description: 'Create a showcase wall, picture moments, and a modern setup with a celebratory soundtrack.',
    image: 'https://images.pexels.com/photos/5212325/pexels-photo-5212325.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  romantic: {
    emoji: '🌹',
    title: 'Romantic Surprise',
    accent: 'from-fuchsia-500 to-pink-500',
    hero: 'A dreamy, intimate setup for a surprise that feels truly special.',
    description: 'Blend floral touches, candlelight, and a curated song list for an after-dark glow.',
    image: 'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
};

const themeOptions = [
  { name: 'Romantic Glow', palette: 'from-rose-100 to-pink-50', preview: '🌸' },
  { name: 'Luxury Gold', palette: 'from-amber-100 to-yellow-50', preview: '✨' },
  { name: 'Floral Dream', palette: 'from-emerald-100 to-green-50', preview: '🌺' },
  { name: 'Neon Party', palette: 'from-fuchsia-100 to-violet-50', preview: '⚡' },
  { name: 'Festival Heritage', palette: 'from-orange-100 to-amber-50', preview: '🎭' },
];

const giftIdeas = [
  { name: 'Personalized Memory Box', price: '₹2,500', rating: '4.9', tag: 'Personalized' },
  { name: 'Handmade Candle Set', price: '₹1,200', rating: '4.8', tag: 'Handmade' },
  { name: 'Budget Love Bundle', price: '₹900', rating: '4.7', tag: 'Budget' },
  { name: 'Premium Photo Album', price: '₹3,800', rating: '5.0', tag: 'Premium' },
];

const songSuggestions = [
  { title: 'Soft Sunshine', artist: 'Arihant', link: 'https://www.youtube.com/results?search_query=soft+sunshine+song' },
  { title: 'Golden Hour Mix', artist: 'Curated', link: 'https://www.youtube.com/results?search_query=golden+hour+romantic+playlist' },
  { title: 'Celebration Loop', artist: 'SoulSync', link: 'https://www.youtube.com/results?search_query=celebration+loop+playlist' },
];

const danceIdeas = [
  'Couple dance with a slow intro and a high-energy finale.',
  'Flash mob choreography with 2–3 family members and a song cue list.',
  'Photo-invite dance challenge for guests to join and record a short clip.',
];

const vendorSuggestions = [
  'Photo booth & themed props',
  'Live event coordinator and setup check',
  'Memento gifting and surprise reveal support',
];

function useCountdown(targetDate: Date) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const diff = Math.max(targetDate.getTime() - now.getTime(), 0);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  return { days, hours, minutes };
}

function calculateBudget(budget: number, guests: number) {
  return {
    decorations: Math.round(budget * 0.28),
    gifts: Math.round(budget * 0.26),
    food: Math.round(budget * 0.24),
    entertainment: Math.round(budget * 0.14),
    photography: Math.round(budget * 0.08),
    guests: Math.max(guests, 8),
  };
}

function formatWhatsappNumber(mobile: string) {
  const cleaned = mobile.replace(/\D/g, '');
  if (!cleaned) {
    return '';
  }
  if (cleaned.startsWith('91') && cleaned.length === 11) {
    return `+${cleaned}`;
  }
  if (cleaned.length === 10) {
    return `+91${cleaned}`;
  }
  return `+${cleaned}`;
}

export default function EventPlanningPage({ onNavigate, selectedEvent }: EventPlanningPageProps) {
  const { t } = useI18n();
  const event = eventCatalog[selectedEvent as EventKey] || eventCatalog.birthday;
  const [selectedTheme, setSelectedTheme] = useState(themeOptions[0].name);
  const [budget, setBudget] = useState(12000);
  const [guests, setGuests] = useState(40);
  const [location, setLocation] = useState('Hyderabad');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [savedMessage, setSavedMessage] = useState('');
  const [bookingStatus, setBookingStatus] = useState('');
  const [bookingForm, setBookingForm] = useState({ name: '', mobile: '', eventDate: '', notes: '' });
  const [bookingSummary, setBookingSummary] = useState<BookingDetails | null>(null);

  const targetDate = useMemo(() => new Date(Date.now() + 1000 * 60 * 60 * 24 * 6 + 1000 * 60 * 30), []);
  const countdown = useCountdown(targetDate);
  const budgetBreakdown = useMemo(() => calculateBudget(budget, guests), [budget, guests]);
  const totalBudget = Object.values(budgetBreakdown).reduce((sum, value) => sum + (typeof value === 'number' ? value : 0), 0);

  const pieSegments = [
    { value: budgetBreakdown.decorations, color: '#f472b6' },
    { value: budgetBreakdown.gifts, color: '#8b5cf6' },
    { value: budgetBreakdown.food, color: '#34d399' },
    { value: budgetBreakdown.entertainment, color: '#38bdf8' },
    { value: budgetBreakdown.photography, color: '#f59e0b' },
  ];

  const chart = pieSegments.reduce<{ offset: number; color: string; value: number }[]>((acc, segment, index) => {
    const previous = acc[index - 1]?.offset || 0;
    acc.push({ offset: previous + (segment.value / totalBudget) * 100, color: segment.color, value: segment.value });
    return acc;
  }, []);

  const toggleWishlist = (name: string) => {
    const alreadySaved = wishlist.includes(name);
    setWishlist((current) => (alreadySaved ? current.filter((item) => item !== name) : [...current, name]));
    setSavedMessage(`${name} ${alreadySaved ? 'removed from' : 'added to'} wishlist.`);
  };

  const handleBookingSubmit = async () => {
    if (!bookingForm.name.trim() || !bookingForm.mobile.trim() || !bookingForm.eventDate) {
      setBookingStatus('Please complete your name, mobile number, and preferred date before booking.');
      return;
    }

    const bookingId = `SLS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const phoneNumber = formatWhatsappNumber(bookingForm.mobile);
    const noteText = bookingForm.notes.trim() ? `Notes: ${bookingForm.notes.trim()}` : 'Notes: No additional instructions shared yet.';
    const message = `Hi SoulSync Team! I have booked ${event.title} for ${bookingForm.eventDate}. Name: ${bookingForm.name.trim()}. Mobile: ${bookingForm.mobile.trim()}. Booking ID: ${bookingId}. Theme: ${selectedTheme}. Budget: ₹${budget.toLocaleString()}. Location: ${location}. ${noteText}`;
    const whatsappMessage = `Hi ${bookingForm.name.trim()}, your ${event.title} booking is confirmed. Booking ID: ${bookingId}. Payment status: Confirmed. Event mood: ${selectedTheme}. Venue: ${location}. Reply with your preferred vendor confirmations.`;

    try {
      const qrDataUrl = await QRCode.toDataURL(message, { width: 220, margin: 1 });
      setBookingSummary({ bookingId, message, whatsappMessage, qrDataUrl });
      setBookingStatus('Booking confirmed! Your QR and WhatsApp draft are ready.');

      if (typeof window !== 'undefined' && phoneNumber) {
        const whatsappUrl = `https://wa.me/${encodeURIComponent(phoneNumber)}?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      }
    } catch (error) {
      setBookingStatus('We could not generate the booking QR yet. Please retry in a moment.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-fuchsia-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr] items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-pink-600 shadow-sm">
              <Sparkles className="w-4 h-4" /> {t('event.title')}
            </p>
            <h1 className="mt-4 text-4xl font-bold text-gray-900">{event.title} planning made beautifully simple</h1>
            <p className="mt-3 max-w-2xl text-gray-600">{event.hero}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => onNavigate('new-celebration')} className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 px-5 py-3 font-semibold text-white shadow-lg">
                {t('event.bookNow')} <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => setSavedMessage('Planning details refreshed for your next move.')} className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-semibold text-gray-700 shadow-sm">
                <Sparkles className="w-4 h-4" /> {t('event.viewMore')}
              </button>
            </div>
            <div className="mt-6 rounded-3xl bg-white/80 p-4 shadow-sm border border-white/60 backdrop-blur-sm">
              <p className="text-sm text-gray-500">{savedMessage || 'Your planner is ready to refine instantly.'}</p>
            </div>
          </div>

          <motion.div className="relative overflow-hidden rounded-[28px] bg-white/80 p-4 shadow-xl border border-white/60">
            <img src={event.image} alt={event.title} loading="lazy" className="h-80 w-full rounded-[22px] object-cover" />
            <div className={`absolute inset-x-6 bottom-6 rounded-2xl bg-gradient-to-r ${event.accent} p-4 text-white`}>
              <p className="text-sm font-semibold">{event.description}</p>
            </div>
          </motion.div>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr,1.05fr]">
          <div className="rounded-[28px] bg-white/80 p-6 shadow-sm border border-white/60">
            <div className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-pink-500" />
              <h2 className="text-xl font-bold text-gray-900">{t('event.themeSelection')}</h2>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {themeOptions.map((theme) => (
                <button
                  key={theme.name}
                  onClick={() => setSelectedTheme(theme.name)}
                  className={`rounded-2xl border p-4 text-left transition-all ${selectedTheme === theme.name ? 'border-pink-400 bg-pink-50' : 'border-gray-100 bg-gray-50 hover:border-pink-100'}`}
                >
                  <div className={`flex h-16 items-center justify-center rounded-xl bg-gradient-to-br ${theme.palette}`}>
                    <span className="text-2xl">{theme.preview}</span>
                  </div>
                  <p className="mt-3 font-semibold text-gray-900">{theme.name}</p>
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-gradient-to-br from-pink-50 to-white p-4">
              <p className="text-sm text-gray-600">Current mood: <span className="font-semibold text-gray-900">{selectedTheme}</span></p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[28px] bg-white/80 p-6 shadow-sm border border-white/60">
              <div className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-pink-500" />
                <h2 className="text-xl font-bold text-gray-900">{t('event.surpriseGifts')}</h2>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {giftIdeas.map((gift) => (
                  <div key={gift.name} className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-gray-900">{gift.name}</p>
                        <p className="text-sm text-gray-500">{gift.tag}</p>
                      </div>
                      <button onClick={() => toggleWishlist(gift.name)} className="rounded-full bg-white px-3 py-1 text-xs text-pink-600">
                        {wishlist.includes(gift.name) ? 'Saved' : 'Wishlist'}
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-semibold text-gray-900">{gift.price}</span>
                      <span className="inline-flex items-center gap-1 text-sm text-amber-500"><Star className="w-3.5 h-3.5" /> {gift.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] bg-white/80 p-6 shadow-sm border border-white/60">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-pink-500" />
                <h2 className="text-xl font-bold text-gray-900">{t('event.aiBudgetPlanner')}</h2>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="text-sm text-gray-600">
                  Budget
                  <input type="range" min={3000} max={50000} step={500} value={budget} onChange={(event) => setBudget(Number(event.target.value))} className="mt-3 w-full accent-pink-500" />
                  <span className="mt-2 block font-semibold text-gray-900">₹{budget.toLocaleString()}</span>
                </label>
                <label className="text-sm text-gray-600">
                  Guests
                  <input type="range" min={10} max={200} step={5} value={guests} onChange={(event) => setGuests(Number(event.target.value))} className="mt-3 w-full accent-fuchsia-500" />
                  <span className="mt-2 block font-semibold text-gray-900">{guests}</span>
                </label>
                <label className="text-sm text-gray-600 sm:col-span-2">
                  Location
                  <input value={location} onChange={(event) => setLocation(event.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2" />
                </label>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-400">Estimated spend</p>
                  <p className="mt-2 text-2xl font-bold text-gray-900">₹{totalBudget.toLocaleString()}</p>
                </div>
                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-400">Venue pulse</p>
                  <p className="mt-2 text-sm text-gray-700">{location} • {guests} guests • {selectedEvent}</p>
                </div>
              </div>
              <div className="mt-4 rounded-2xl bg-gradient-to-br from-pink-50 via-white to-fuchsia-50 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="relative h-36 w-36 rounded-full" style={{ background: `conic-gradient(${pieSegments.map((segment, index) => `${segment.color} ${index === 0 ? 0 : chart[index - 1].offset}% ${chart[index].offset}%`).join(', ')})` }}>
                    <div className="absolute inset-5 rounded-full bg-white flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-xs text-gray-400">Total</p>
                        <p className="font-semibold text-gray-900">₹{totalBudget.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-gray-700">
                    {pieSegments.map((segment) => (
                      <div key={segment.color} className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: segment.color }} />
                        <span className="capitalize">{segment.color === '#f472b6' ? 'Decorations' : segment.color === '#8b5cf6' ? 'Gifts' : segment.color === '#34d399' ? 'Food' : segment.color === '#38bdf8' ? 'Entertainment' : 'Photography'}</span>
                        <span className="font-semibold text-gray-900">₹{segment.value.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr,1fr]">
          <div className="rounded-[28px] bg-white/80 p-6 shadow-sm border border-white/60">
            <div className="flex items-center gap-2">
              <Music2 className="w-5 h-5 text-pink-500" />
              <h2 className="text-xl font-bold text-gray-900">{t('event.danceSongs')}</h2>
            </div>
            <div className="mt-4 space-y-3">
              {songSuggestions.map((song) => (
                <div key={song.title} className="flex items-center justify-between rounded-2xl bg-gray-50 px-4 py-3">
                  <div>
                    <p className="font-semibold text-gray-900">{song.title}</p>
                    <p className="text-sm text-gray-500">{song.artist}</p>
                  </div>
                  <a href={song.link} target="_blank" rel="noreferrer" className="rounded-full bg-pink-500 px-3 py-1 text-sm font-semibold text-white">
                    Preview
                  </a>
                </div>
              ))}
            </div>
            <div className="mt-5 overflow-hidden rounded-2xl border border-gray-100">
              <iframe
                className="aspect-video w-full"
                src="https://www.youtube.com/embed/2Vv-BfVoq4g"
                title="Celebration mood video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="mt-4 rounded-2xl bg-gray-50 p-4">
              <p className="text-sm font-semibold text-gray-900">Dance ideas</p>
              <ul className="mt-3 space-y-2 text-sm text-gray-600">
                {danceIdeas.map((idea) => (
                  <li key={idea} className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-pink-500" /> {idea}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-[28px] bg-white/80 p-6 shadow-sm border border-white/60">
            <div className="flex items-center gap-2">
              <Clock3 className="w-5 h-5 text-pink-500" />
              <h2 className="text-xl font-bold text-gray-900">{t('event.timeline')}</h2>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-gradient-to-br from-pink-50 to-white p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-gray-400">Countdown</p>
                <div className="mt-3 flex gap-2 text-center">
                  <div className="rounded-xl bg-white px-3 py-2"><p className="text-lg font-bold text-gray-900">{countdown.days}</p><p className="text-[11px] text-gray-500">Days</p></div>
                  <div className="rounded-xl bg-white px-3 py-2"><p className="text-lg font-bold text-gray-900">{countdown.hours}</p><p className="text-[11px] text-gray-500">Hours</p></div>
                  <div className="rounded-xl bg-white px-3 py-2"><p className="text-lg font-bold text-gray-900">{countdown.minutes}</p><p className="text-[11px] text-gray-500">Min</p></div>
                </div>
              </div>
              <div className="rounded-2xl bg-gray-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-gray-400">Timeline cues</p>
                <ul className="mt-3 space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2"><CalendarRange className="w-4 h-4 text-pink-500" />Venue prep and décor setup</li>
                  <li className="flex items-center gap-2"><Heart className="w-4 h-4 text-pink-500" />Personal surprise moment</li>
                  <li className="flex items-center gap-2"><Users className="w-4 h-4 text-pink-500" />Guest arrival and photo corner</li>
                  <li className="flex items-center gap-2"><Waves className="w-4 h-4 text-pink-500" />Music, cake, and celebration toast</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 rounded-2xl bg-gray-50 p-4">
              <p className="text-sm font-semibold text-gray-900">Vendor coordination</p>
              <ul className="mt-3 space-y-2 text-sm text-gray-600">
                {vendorSuggestions.map((item) => (
                  <li key={item} className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-pink-500" /> {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-[28px] bg-white/80 p-6 shadow-sm border border-white/60">
          <div className="flex items-center gap-2">
            <PartyPopper className="w-5 h-5 text-pink-500" />
            <h2 className="text-xl font-bold text-gray-900">Remote celebration planner</h2>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Object.entries(eventCatalog).map(([key, item]) => (
              <motion.button
                key={key}
                whileHover={{ y: -4 }}
                onClick={() => onNavigate(`event-planning:${key}`)}
                className="overflow-hidden rounded-[24px] border border-gray-100 bg-gradient-to-br from-white to-pink-50 text-left shadow-sm"
              >
                <div className="relative h-40">
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${item.accent} opacity-70`} />
                  <div className="absolute inset-0 flex items-end p-4 text-white">
                    <div>
                      <p className="text-lg font-bold">{item.emoji} {item.title}</p>
                      <p className="text-sm text-white/90">{item.description}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-700">{item.hero}</p>
                  <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-pink-600">
                    Plan this event <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-[28px] bg-white/80 p-6 shadow-sm border border-white/60">
            <div className="flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-pink-500" />
              <h2 className="text-xl font-bold text-gray-900">Book and confirm your event</h2>
            </div>
            <p className="mt-2 text-sm text-gray-600">Share the guest details, preferred date, and we will generate a booking QR and WhatsApp confirmation instantly.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="text-sm text-gray-600">
                Full name
                <input
                  value={bookingForm.name}
                  onChange={(event) => setBookingForm((current) => ({ ...current, name: event.target.value }))}
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2"
                  placeholder="Aisha Verma"
                />
              </label>
              <label className="text-sm text-gray-600">
                Mobile number
                <input
                  value={bookingForm.mobile}
                  onChange={(event) => setBookingForm((current) => ({ ...current, mobile: event.target.value }))}
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2"
                  placeholder="9876543210"
                />
              </label>
              <label className="text-sm text-gray-600 sm:col-span-2">
                Preferred date & time
                <input
                  type="datetime-local"
                  value={bookingForm.eventDate}
                  onChange={(event) => setBookingForm((current) => ({ ...current, eventDate: event.target.value }))}
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2"
                />
              </label>
              <label className="text-sm text-gray-600 sm:col-span-2">
                Notes for the team
                <textarea
                  value={bookingForm.notes}
                  onChange={(event) => setBookingForm((current) => ({ ...current, notes: event.target.value }))}
                  className="mt-2 min-h-[100px] w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2"
                  placeholder="Share surprise ideas, gift preferences, or a custom theme note."
                />
              </label>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={handleBookingSubmit}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 px-5 py-3 font-semibold text-white shadow-lg"
              >
                Confirm booking <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('new-celebration')}
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-semibold text-gray-700 shadow-sm"
              >
                Pay with card <ShieldCheck className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-3 text-sm text-gray-600">{bookingStatus || 'Your booking confirmation will appear here after you submit.'}</p>
          </div>

          <div className="rounded-[28px] bg-white/80 p-6 shadow-sm border border-white/60">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-pink-500" />
              <h2 className="text-xl font-bold text-gray-900">Booking summary</h2>
            </div>
            {bookingSummary ? (
              <div className="mt-4 space-y-4">
                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-400">Booking ID</p>
                  <p className="mt-2 text-lg font-bold text-gray-900">{bookingSummary.bookingId}</p>
                  <p className="mt-2 text-sm text-gray-600">{bookingSummary.message}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-gray-700">
                  <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-pink-500" /> {location}</span>
                  <span className="inline-flex items-center gap-2"><Camera className="w-4 h-4 text-pink-500" /> Photo assistant included</span>
                  <span className="inline-flex items-center gap-2"><Ticket className="w-4 h-4 text-pink-500" /> Payment confirmed</span>
                </div>
                <div className="rounded-2xl border border-dashed border-pink-200 bg-pink-50 p-4 text-center">
                  <img src={bookingSummary.qrDataUrl} alt="Booking QR code" className="mx-auto h-40 w-40 rounded-2xl bg-white p-2" />
                  <p className="mt-3 text-sm text-gray-600">Scan the QR to verify booking details on-site.</p>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-pink-50 to-white p-4">
                  <p className="text-sm font-semibold text-gray-900">WhatsApp draft</p>
                  <p className="mt-2 text-sm text-gray-600">{bookingSummary.whatsappMessage}</p>
                </div>
              </div>
            ) : (
              <div className="mt-4 rounded-2xl bg-gray-50 p-5 text-sm text-gray-600">
                After confirmation, your booking QR, payment status, and WhatsApp-ready message will be shown here.
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 rounded-[28px] bg-gradient-to-r from-pink-500 to-fuchsia-500 p-6 text-white shadow-[0_20px_60px_rgba(244,114,182,0.24)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">Low-cost planning</p>
              <h2 className="mt-2 text-2xl font-bold">Keep the experience premium without burning credits.</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl bg-white/15 px-4 py-3">
              <Ticket className="w-4 h-4" />
              Lightweight planner • instant WhatsApp confirmation • card payment ready
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
