import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Bell, BookOpen, ChevronDown, Globe, Heart, Layers, LayoutDashboard, LogOut, Menu, Palette, Radio, Shield, Theater, UserCircle2, X, Zap, Clock, Gem } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useI18n } from '../hooks/useI18n';
import { useTheme } from '../hooks/useTheme';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onBack?: () => void;
  showBack?: boolean;
}

export default function Navbar({ currentPage, onNavigate, onBack, showBack = false }: NavbarProps) {
  const { user, profile, signOut } = useAuth();
  const { t, lang, setLang, languages } = useI18n();
  const { theme, setTheme, allThemes } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showFeaturesMenu, setShowFeaturesMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = useMemo(() => [
    { id: 'home', label: t('nav.home') },
    { id: 'celebrations', label: t('nav.celebrations') },
    { id: 'companions', label: t('nav.companions') },
    { id: 'memories', label: t('nav.memories') },
    { id: 'marketplace', label: t('nav.marketplace') },
  ], [t]);

  const featureItems = [
    { id: 'emotion-ai', label: 'Emotion AI', icon: Zap },
    { id: 'ai-story-voice', label: 'AI Stories & Voice', icon: BookOpen },
    { id: 'memory-timeline', label: 'Memory Timeline', icon: Clock },
    { id: 'kindness', label: 'Kindness Network', icon: Shield },
    { id: 'live-stream', label: 'Live Streaming', icon: Radio },
    { id: 'theatre', label: 'Theatre & Emergency', icon: Theater },
    { id: 'nft-albums', label: 'NFT Albums', icon: Gem },
    { id: 'hologram', label: 'Hologram Messages', icon: Layers },
  ];

  const notifications = [
    { title: t('nav.notificationStream'), detail: t('nav.notificationStreamDetail') },
    { title: t('nav.notificationMemory'), detail: t('nav.notificationMemoryDetail') },
    { title: t('nav.notificationGift'), detail: t('nav.notificationGiftDetail') },
  ];

  const handleNav = (page: string) => {
    onNavigate(page);
    setMobileOpen(false);
    setShowFeaturesMenu(false);
    setShowLangMenu(false);
    setShowThemeMenu(false);
    setShowNotifications(false);
    setShowProfileMenu(false);
  };

  const handleProfileNavigation = (page: string) => {
    handleNav(page);
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      style={{ backgroundColor: 'var(--app-surface)' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-2xl border-b border-white/70 shadow-[0_12px_40px_rgba(244,114,182,0.14)]' : 'backdrop-blur-2xl border-b border-white/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          <div className="flex items-center gap-3">
            {showBack && (
              <button
                onClick={onBack}
                className="flex items-center gap-2 rounded-xl border border-white/70 bg-white/80 px-3 py-2 text-sm font-medium text-gray-700 shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                {t('nav.back')}
              </button>
            )}
            <button onClick={() => handleNav('home')} className="flex items-center gap-3 group">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 via-fuchsia-500 to-purple-500 shadow-[0_12px_30px_rgba(244,114,182,0.35)]">
                <Heart className="w-5 h-5 text-white" fill="white" />
                <span className="absolute inset-0 rounded-2xl bg-white/10 blur-md" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-gray-900">SoulSync</p>
                <p className="text-[11px] text-pink-600">Emotional Tech</p>
              </div>
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className="relative px-4 py-2 rounded-xl text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-2 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500"
                    />
                  )}
                </button>
              );
            })}

            <div className="relative">
              <button
                onClick={() => { setShowFeaturesMenu((value) => !value); setShowLangMenu(false); setShowThemeMenu(false); setShowNotifications(false); setShowProfileMenu(false); }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                {t('nav.features')}
                <ChevronDown className={`w-4 h-4 transition-transform ${showFeaturesMenu ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {showFeaturesMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute left-0 mt-2 w-72 rounded-2xl border border-pink-100 bg-white/95 p-2 shadow-[0_20px_60px_rgba(244,114,182,0.16)] backdrop-blur-2xl"
                  >
                    {featureItems.map((feature) => (
                      <button
                        key={feature.id}
                        onClick={() => handleNav(feature.id)}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-gray-700 hover:bg-pink-50"
                      >
                        <feature.icon className="w-4 h-4 text-pink-500" />
                        {feature.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => { setShowNotifications((value) => !value); setShowProfileMenu(false); setShowLangMenu(false); setShowThemeMenu(false); setShowFeaturesMenu(false); }}
                className="relative p-2.5 rounded-xl text-gray-600 hover:bg-white hover:text-gray-900 transition-colors"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-pink-500 px-1 text-[11px] font-semibold text-white">3</span>
              </button>
              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 mt-2 w-72 rounded-2xl border border-pink-100 bg-white/95 p-3 shadow-[0_20px_60px_rgba(244,114,182,0.16)] backdrop-blur-2xl"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">{t('nav.notifications')}</p>
                    <div className="mt-2 space-y-2">
                      {notifications.map((item) => (
                        <div key={item.title} className="rounded-xl bg-gray-50 px-3 py-2">
                          <p className="text-sm font-medium text-gray-900">{item.title}</p>
                          <p className="text-xs text-gray-500">{item.detail}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative">
              <button
                onClick={() => { setShowLangMenu((value) => !value); setShowThemeMenu(false); setShowFeaturesMenu(false); setShowNotifications(false); setShowProfileMenu(false); }}
                className="p-2.5 rounded-xl text-gray-600 hover:bg-white hover:text-gray-900 transition-colors"
              >
                <Globe className="w-4 h-4" />
              </button>
              <AnimatePresence>
                {showLangMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 mt-2 w-44 rounded-2xl border border-pink-100 bg-white/95 p-2 shadow-[0_20px_60px_rgba(244,114,182,0.16)] backdrop-blur-2xl"
                  >
                    {languages.map((item) => (
                      <button
                        key={item.code}
                        onClick={() => { setLang(item.code); setShowLangMenu(false); }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm ${lang === item.code ? 'bg-pink-50 text-pink-600' : 'text-gray-700 hover:bg-gray-50'}`}
                      >
                        {item.name}
                        {lang === item.code && <span className="text-xs">✓</span>}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative">
              <button
                onClick={() => { setShowThemeMenu((value) => !value); setShowLangMenu(false); setShowFeaturesMenu(false); setShowNotifications(false); setShowProfileMenu(false); }}
                className="p-2.5 rounded-xl text-gray-600 hover:bg-white hover:text-gray-900 transition-colors"
              >
                <Palette className="w-4 h-4" />
              </button>
              <AnimatePresence>
                {showThemeMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 mt-2 w-52 rounded-2xl border border-pink-100 bg-white/95 p-2 shadow-[0_20px_60px_rgba(244,114,182,0.16)] backdrop-blur-2xl"
                  >
                    {allThemes.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => { setTheme(item.id); setShowThemeMenu(false); }}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm ${theme === item.id ? 'bg-pink-50 text-pink-600' : 'text-gray-700 hover:bg-gray-50'}`}
                      >
                        <span className={`h-3 w-3 rounded-full bg-gradient-to-br ${item.gradient.split(' ').slice(0, 2).join(' ')}`}></span>
                        {item.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => { setShowProfileMenu((value) => !value); setShowNotifications(false); setShowLangMenu(false); setShowThemeMenu(false); setShowFeaturesMenu(false); }}
                  className="flex items-center gap-2 rounded-xl border border-white/70 bg-white/80 px-3 py-2 text-sm font-medium text-gray-700 shadow-sm"
                >
                  <UserCircle2 className="w-4 h-4 text-pink-500" />
                  {profile?.full_name || user.email}
                  <ChevronDown className={`w-4 h-4 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {showProfileMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute right-0 mt-2 w-56 rounded-2xl border border-pink-100 bg-white/95 p-2 shadow-[0_20px_60px_rgba(244,114,182,0.16)] backdrop-blur-2xl"
                    >
                      <button onClick={() => handleProfileNavigation(profile?.role === 'vendor' ? 'vendor-dashboard' : profile?.role === 'admin' ? 'admin-dashboard' : 'dashboard')} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <LayoutDashboard className="w-4 h-4 text-pink-500" />
                        {t('nav.dashboard')}
                      </button>
                      <button onClick={() => handleProfileNavigation('marketplace')} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <Heart className="w-4 h-4 text-pink-500" />
                        {t('nav.saved')}
                      </button>
                      <button onClick={() => { signOut(); handleNav('home'); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-red-500 hover:bg-red-50">
                        <LogOut className="w-4 h-4" />
                        {t('nav.logout')}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button onClick={() => handleNav('login')} className="px-4 py-2 rounded-xl text-sm font-medium text-gray-700 hover:bg-white transition-colors">{t('nav.login')}</button>
                <button onClick={() => handleNav('signup')} className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(244,114,182,0.28)]">{t('nav.signup')}</button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => { setShowNotifications((value) => !value); setShowProfileMenu(false); setShowLangMenu(false); setShowThemeMenu(false); }}
              className="relative p-2.5 rounded-xl text-gray-700"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-pink-500 px-1 text-[11px] font-semibold text-white">3</span>
            </button>
            <button onClick={() => setMobileOpen((value) => !value)} className="p-2.5 rounded-xl text-gray-700">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/60 bg-white/95 md:hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <button key={item.id} onClick={() => handleNav(item.id)} className={`w-full rounded-xl px-4 py-3 text-left text-sm font-medium ${currentPage === item.id ? 'bg-pink-50 text-pink-600' : 'text-gray-700 hover:bg-gray-50'}`}>
                  {item.label}
                </button>
              ))}
              <div className="rounded-2xl border border-pink-100 bg-gray-50 p-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">{t('nav.features')}</p>
                <div className="mt-2 space-y-1">
                  {featureItems.map((feature) => (
                    <button key={feature.id} onClick={() => handleNav(feature.id)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-gray-700 hover:bg-white">
                      <feature.icon className="w-4 h-4 text-pink-500" />
                      {feature.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-pink-100 bg-gray-50 p-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">{t('nav.language')}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {languages.map((item) => (
                    <button key={item.code} onClick={() => setLang(item.code)} className={`rounded-full px-3 py-1 text-xs ${lang === item.code ? 'bg-pink-500 text-white' : 'bg-white text-gray-700'}`}>
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-pink-100 bg-gray-50 p-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">{t('nav.theme')}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {allThemes.map((item) => (
                    <button key={item.id} onClick={() => setTheme(item.id)} className={`rounded-full px-3 py-1 text-xs ${theme === item.id ? 'bg-pink-500 text-white' : 'bg-white text-gray-700'}`}>
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
              {user ? (
                <button onClick={() => handleNav(profile?.role === 'vendor' ? 'vendor-dashboard' : profile?.role === 'admin' ? 'admin-dashboard' : 'dashboard')} className="flex w-full items-center gap-3 rounded-xl bg-pink-50 px-4 py-3 text-sm font-medium text-pink-700">
                  <LayoutDashboard className="w-4 h-4" />
                  {t('nav.dashboard')}
                </button>
              ) : (
                <div className="space-y-2">
                  <button onClick={() => handleNav('login')} className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700">{t('nav.login')}</button>
                  <button onClick={() => handleNav('signup')} className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 px-4 py-3 text-sm font-semibold text-white">{t('nav.signup')}</button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
