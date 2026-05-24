import { motion } from 'framer-motion';
import { useI18n } from '../hooks/useI18n';
import { Heart, Gift, Users, Camera, Sparkles, Share2, ArrowRight, Star, MessageCircle, Video, Phone, Zap, Radio, Theater, Shield, Gem, Layers, Lock } from 'lucide-react';
import { FloatingHearts, FloatingBlobs, ScrollReveal, AnimatedCard, GlowButton, FloatingQuote, TypingText, ConfettiBurst } from './Animations';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const emotionalQuotes = [
  "The best things in life are the people you love, the places you've been, and the memories you've made.",
  "Distance means so little when someone means so much.",
  "Every celebration is a chance to say: You matter to me.",
  "Love knows no distance. It just needs a heart willing to reach.",
  "The most precious gift you can give someone is your presence.",
];

// Feature images — real Pexels images relevant to each feature
const featureImages = [
  {
    src: 'https://images.pexels.com/photos/6193531/pexels-photo-6193531.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'Remote Celebrations',
    desc: 'Plan surprise birthdays, anniversaries & more from anywhere',
    tag: '🎂 Celebrations',
  },
  {
    src: 'https://images.pexels.com/photos/5427648/pexels-photo-5427648.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'Emotional Companions',
    desc: 'Connect with verified companions who genuinely care',
    tag: '💬 Companions',
  },
  {
    src: 'https://images.pexels.com/photos/3760529/pexels-photo-3760529.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'Memory Timeline',
    desc: 'Preserve and relive your most precious moments forever',
    tag: '📸 Memories',
  },
  {
    src: 'https://images.pexels.com/photos/7862608/pexels-photo-7862608.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'AI Celebration Planner',
    desc: 'Let AI craft the perfect celebration plan just for you',
    tag: '✨ AI Planning',
  },
  {
    src: 'https://images.pexels.com/photos/3171837/pexels-photo-3171837.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'Live Streaming',
    desc: 'Private rooms with real-time reactions & live sharing',
    tag: '📡 Live Stream',
  },
  {
    src: 'https://images.pexels.com/photos/5862287/pexels-photo-5862287.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'Theatre Surprise',
    desc: 'Book a cinema screen for your epic announcement moment',
    tag: '🎭 Theatre',
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  const { t } = useI18n();
  const { user } = useAuth();
  const [confetti, setConfetti] = useState(false);

  const features = [
    { icon: Gift, title: 'Remote Celebrations', desc: 'Plan and execute celebrations for loved ones from anywhere in the world.', color: 'from-pink-400 to-fuchsia-500', shadow: 'shadow-pink-200', page: 'new-celebration' },
    { icon: Users, title: 'Emotional Companions', desc: 'Connect with verified companions who care and listen.', color: 'from-fuchsia-400 to-purple-500', shadow: 'shadow-fuchsia-200', page: 'companions' },
    { icon: Camera, title: 'Memory Timeline', desc: 'Capture and relive your most precious celebration moments.', color: 'from-rose-400 to-pink-500', shadow: 'shadow-rose-200', page: 'memories' },
    { icon: Sparkles, title: 'AI Celebration Planner', desc: 'Let AI craft the perfect celebration plan for any occasion.', color: 'from-purple-400 to-fuchsia-500', shadow: 'shadow-purple-200', page: 'emotion-ai' },
    { icon: Share2, title: 'Social Sharing', desc: 'Share your celebrations and memories with the world.', color: 'from-pink-400 to-rose-500', shadow: 'shadow-pink-200', page: 'memories' },
  ];

  const advancedFeatures = [
    { icon: Zap, title: 'Emotion AI Engine', desc: 'Type how you feel and get personalized celebration suggestions.', color: 'from-pink-400 to-fuchsia-500', shadow: 'shadow-pink-200', page: 'emotion-ai' },
    { icon: Radio, title: 'Live Celebration Streaming', desc: 'Private livestream rooms with real-time reactions and emojis.', color: 'from-rose-400 to-pink-500', shadow: 'shadow-rose-200', page: 'live-stream' },
    { icon: Theater, title: 'Theatre Surprise', desc: 'Book theater screen time for your special announcement.', color: 'from-fuchsia-400 to-purple-500', shadow: 'shadow-fuchsia-200', page: 'theatre' },
    { icon: Shield, title: 'Stranger Kindness Network', desc: 'Verified volunteers deliver emotional messages and join celebrations.', color: 'from-purple-400 to-fuchsia-500', shadow: 'shadow-purple-200', page: 'kindness' },
    { icon: Gem, title: 'NFT Memory Albums', desc: 'Collectible premium emotional albums for your most precious moments.', color: 'from-pink-400 to-rose-500', shadow: 'shadow-pink-200', page: 'nft-albums' },
    { icon: Layers, title: 'Hologram Messages', desc: 'Future-ready AR hologram wishes and 3D emotional greetings.', color: 'from-rose-400 to-fuchsia-500', shadow: 'shadow-rose-200', page: 'hologram' },
  ];

  const companionFeatures = [
    { icon: MessageCircle, title: t('companion.text'), desc: 'Express yourself through words', color: 'bg-pink-50 text-pink-600' },
    { icon: Phone, title: t('companion.voice'), desc: 'Hear a caring voice', color: 'bg-fuchsia-50 text-fuchsia-600' },
    { icon: Video, title: t('companion.video'), desc: 'Face-to-face connection', color: 'bg-rose-50 text-rose-600' },
  ];

  const testimonials = [
    { name: 'Priya S.', text: 'SoulSync helped me surprise my mother on her birthday from 5000 miles away. She cried tears of joy!', role: 'Software Engineer, USA' },
    { name: 'Raj K.', text: 'The emotional companion feature changed my life. I was so lonely after moving to a new city.', role: 'Student, Hyderabad' },
    { name: 'Ananya M.', text: 'I planned my entire anniversary celebration through SoulSync. The AI planner is incredible!', role: 'Doctor, Bangalore' },
  ];

  const handleProtectedNav = (page: string) => {
    if (!user) {
      setConfetti(false);
      onNavigate('login');
    } else {
      onNavigate(page);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-fuchsia-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <FloatingBlobs />
        <FloatingHearts count={20} />

        <ConfettiBurst trigger={confetti} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50/80 backdrop-blur-sm border border-pink-100 text-pink-600 text-sm font-medium mb-8">
              <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}>
                <Heart className="w-3.5 h-3.5" fill="currentColor" />
              </motion.div>
              {t('hero.badge')}
            </div>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-gray-900 leading-tight tracking-tight mb-6"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
          >
            <TypingText text={t('hero.title')} className="block" />
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }}
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }}
          >
            <GlowButton
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white font-semibold text-lg shadow-xl shadow-pink-200 flex items-center gap-2 group"
              onClick={() => { setConfetti(true); setTimeout(() => setConfetti(false), 2000); onNavigate(user ? 'dashboard' : 'signup'); }}
            >
              {user ? t('hero.goToDashboard') : t('hero.cta')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </GlowButton>
            <motion.button
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={() => handleProtectedNav('celebrations')}
              className="px-8 py-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200/50 text-gray-700 font-semibold text-lg hover:bg-white hover:shadow-lg transition-all flex items-center gap-2"
            >
              {!user && <Lock className="w-4 h-4 text-gray-400" />}
              {t('hero.cta2')}
            </motion.button>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mb-12">
            <FloatingQuote quotes={emotionalQuotes} />
          </motion.div>

          {/* Feature Images Grid — replaces slideshow */}
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1 }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-6">
              {t('home.featureBanner')}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-4xl mx-auto">
              {featureImages.map((img, i) => (
                <motion.div
                  key={i}
                  className="relative rounded-2xl overflow-hidden group cursor-pointer shadow-lg"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.1 + i * 0.08 }}
                  whileHover={{ scale: 1.03, zIndex: 10 }}
                  onClick={() => handleProtectedNav(features[i % features.length]?.page || 'dashboard')}
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="w-full h-36 sm:h-44 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 text-left">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium mb-1">{img.tag}</span>
                    <p className="text-white text-xs font-semibold leading-tight">{img.label}</p>
                    <p className="text-white/70 text-xs hidden sm:block leading-tight mt-0.5">{img.desc}</p>
                  </div>
                  {!user && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
                      <Lock className="w-3 h-3 text-white" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
            {!user && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} className="text-center text-gray-400 text-sm mt-4 flex items-center justify-center gap-1">
                <Lock className="w-3.5 h-3.5" /> {t('home.unlockFeatures')}
              </motion.p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-24 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t('home.coreTitle')}</h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">{t('home.coreSubtitle')}</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <AnimatedCard className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 hover:border-pink-100 shadow-sm hover:shadow-xl transition-all h-full cursor-pointer relative" onClick={() => handleProtectedNav(feature.page)}>
                  {!user && <div className="absolute top-3 right-3"><Lock className="w-3.5 h-3.5 text-gray-300" /></div>}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg ${feature.shadow} mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-3">{feature.desc}</p>
                  <span className="text-pink-500 text-sm font-medium flex items-center gap-1">
                    {user ? t('home.explore') : t('home.signInToAccess')} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </AnimatedCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Features */}
      <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50 border border-pink-100 text-pink-600 text-sm font-medium mb-4">
                <Sparkles className="w-3.5 h-3.5" /> {t('nav.features')}
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t('home.advancedTitle')}</h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">{t('home.advancedSubtitle')}</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advancedFeatures.map((feature, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <AnimatedCard className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 hover:border-pink-100 shadow-sm hover:shadow-xl transition-all h-full cursor-pointer relative" onClick={() => handleProtectedNav(feature.page)}>
                  {!user && <div className="absolute top-3 right-3"><Lock className="w-3.5 h-3.5 text-gray-300" /></div>}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg ${feature.shadow} mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-3">{feature.desc}</p>
                  <span className="text-pink-500 text-sm font-medium flex items-center gap-1">
                    {user ? t('home.explore') : t('home.signInToAccess')} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </AnimatedCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Companion Section */}
      <section className="py-24 bg-gradient-to-br from-fuchsia-50 via-white to-pink-50 relative overflow-hidden">
        <FloatingBlobs />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50 border border-pink-100 text-pink-600 text-sm font-medium mb-4">
                <Heart className="w-3.5 h-3.5" fill="currentColor" /> {t('home.companionBadge')}
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t('companion.title')}</h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">{t('companion.subtitle')}</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {companionFeatures.map((feature, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <AnimatedCard className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 text-center h-full">
                  <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mx-auto mb-4`}>
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-500 text-sm">{feature.desc}</p>
                </AnimatedCard>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <div className="text-center">
              <GlowButton className="px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white font-semibold shadow-xl shadow-pink-200 flex items-center gap-2 mx-auto group" onClick={() => handleProtectedNav('companions')}>
                {user ? t('hero.findCompanion') : t('hero.signInToFindCompanion')} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </GlowButton>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t('home.storiesTitle')}</h2>
              <p className="text-gray-500 text-lg">{t('home.storiesSubtitle')}</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <AnimatedCard className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 h-full">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (<Star key={j} className="w-4 h-4 text-amber-400" fill="currentColor" />))}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">"{item.text}"</p>
                  <div><p className="font-semibold text-gray-900 text-sm">{item.name}</p><p className="text-gray-400 text-xs">{item.role}</p></div>
                </AnimatedCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-pink-500 to-fuchsia-500 relative overflow-hidden">
        <FloatingHearts count={8} />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t('home.ctaTitle')}</h2>
            <p className="text-pink-100 text-lg mb-8">{t('home.ctaSubtitle')}</p>
            {user ? (
              <GlowButton className="px-8 py-4 rounded-2xl bg-white text-pink-600 font-semibold text-lg shadow-xl" onClick={() => onNavigate('dashboard')}>
                {t('hero.goToDashboard')}
              </GlowButton>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <GlowButton className="px-8 py-4 rounded-2xl bg-white text-pink-600 font-semibold text-lg shadow-xl" onClick={() => onNavigate('signup')}>
                  {t('home.getStartedFree')}
                </GlowButton>
                <button onClick={() => onNavigate('login')} className="px-8 py-4 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold text-lg hover:bg-white/30 transition-all">
                  {t('home.logIn')}
                </button>
              </div>
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-fuchsia-500 rounded-lg flex items-center justify-center"><Heart className="w-4 h-4 text-white" fill="white" /></div>
              <span className="text-white font-bold">SoulSync</span>
            </div>
            <p className="text-sm">{t('home.footerTagline')}</p>
            <p className="text-xs text-gray-500">&copy; 2026 SoulSync. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
