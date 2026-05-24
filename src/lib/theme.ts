import type { Theme } from '../types/database';

export const themes: { id: Theme; name: string; gradient: string; bg: string; card: string; text: string; accent: string }[] = [
  { id: 'light', name: 'Light', gradient: 'from-pink-50 via-white to-fuchsia-50', bg: 'bg-white', card: 'bg-white/80 backdrop-blur-xl border border-pink-200/50', text: 'text-gray-900', accent: 'bg-pink-500' },
  { id: 'dark', name: 'Dark', gradient: 'from-gray-950 via-slate-900 to-gray-950', bg: 'bg-gray-950', card: 'bg-gray-900/80 backdrop-blur-xl border border-gray-700/50', text: 'text-gray-100', accent: 'bg-pink-400' },
  { id: 'pink', name: 'Romantic Pink', gradient: 'from-pink-50 via-rose-50 to-fuchsia-50', bg: 'bg-pink-50', card: 'bg-white/70 backdrop-blur-xl border border-pink-200/50', text: 'text-pink-900', accent: 'bg-pink-500' },
  { id: 'purple', name: 'Purple Premium', gradient: 'from-violet-50 via-fuchsia-50 to-purple-50', bg: 'bg-violet-50', card: 'bg-white/70 backdrop-blur-xl border border-violet-200/50', text: 'text-violet-950', accent: 'bg-violet-500' },
  { id: 'blue', name: 'Blue Calm', gradient: 'from-sky-50 via-cyan-50 to-indigo-50', bg: 'bg-sky-50', card: 'bg-white/70 backdrop-blur-xl border border-sky-200/50', text: 'text-sky-950', accent: 'bg-sky-500' },
  { id: 'golden', name: 'Golden Luxury', gradient: 'from-amber-50 via-rose-50 to-yellow-50', bg: 'bg-amber-50', card: 'bg-white/70 backdrop-blur-xl border border-amber-200/50', text: 'text-amber-950', accent: 'bg-amber-500' },
];

export const themeVariables: Record<Theme, { bg: string; surface: string; text: string; accent: string; glow: string; gradient: string }> = {
  light: {
    bg: '#fffafc',
    surface: 'rgba(255,255,255,0.85)',
    text: '#111827',
    accent: '#ec4899',
    glow: 'rgba(244,114,182,0.22)',
    gradient: 'linear-gradient(135deg, rgba(253,242,248,1) 0%, rgba(255,255,255,1) 48%, rgba(245,243,255,1) 100%)',
  },
  dark: {
    bg: '#09090b',
    surface: 'rgba(24,24,27,0.88)',
    text: '#f8fafc',
    accent: '#f472b6',
    glow: 'rgba(244,114,182,0.2)',
    gradient: 'linear-gradient(135deg, rgba(15,23,42,1) 0%, rgba(24,24,27,1) 44%, rgba(15,23,42,1) 100%)',
  },
  pink: {
    bg: '#fff5f7',
    surface: 'rgba(255,255,255,0.86)',
    text: '#831843',
    accent: '#ec4899',
    glow: 'rgba(244,114,182,0.2)',
    gradient: 'linear-gradient(135deg, rgba(252,231,243,1) 0%, rgba(255,255,255,1) 50%, rgba(253,242,248,1) 100%)',
  },
  purple: {
    bg: '#f5f3ff',
    surface: 'rgba(255,255,255,0.86)',
    text: '#2e1065',
    accent: '#8b5cf6',
    glow: 'rgba(139,92,246,0.2)',
    gradient: 'linear-gradient(135deg, rgba(237,233,254,1) 0%, rgba(255,255,255,1) 52%, rgba(244,114,182,0.16) 100%)',
  },
  blue: {
    bg: '#eff6ff',
    surface: 'rgba(255,255,255,0.86)',
    text: '#0f172a',
    accent: '#38bdf8',
    glow: 'rgba(56,189,248,0.2)',
    gradient: 'linear-gradient(135deg, rgba(224,242,254,1) 0%, rgba(255,255,255,1) 48%, rgba(224,231,255,1) 100%)',
  },
  golden: {
    bg: '#fff7ed',
    surface: 'rgba(255,255,255,0.88)',
    text: '#713f12',
    accent: '#f59e0b',
    glow: 'rgba(245,158,11,0.2)',
    gradient: 'linear-gradient(135deg, rgba(255,247,237,1) 0%, rgba(255,255,255,1) 50%, rgba(254,243,199,1) 100%)',
  },
};

export function getTheme(id: Theme) {
  return themes.find((t) => t.id === id) || themes[0];
}

export function setTheme(theme: Theme) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('soulsync-theme', theme);
  }
}

export function getStoredTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'light';
  }

  const stored = localStorage.getItem('soulsync-theme') as Theme | null;
  return stored && themeVariables[stored] ? stored : 'light';
}
