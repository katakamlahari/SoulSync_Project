import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { getLanguage } from '../lib/i18n';
import { supabase } from '../lib/supabase';
import type { Profile, Role } from '../types/database';

interface User {
  id: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string, fullName: string, role?: Role, phone?: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
      if (error) {
        setProfile(null);
        return;
      }
      setProfile(data as Profile | null);
    } catch {
      setProfile(null);
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        setUser(session?.user ? { id: session.user.id, email: session.user.email ?? '' } : null);
        if (session?.user) {
          await fetchProfile(session.user.id);
        }
      } catch {
        setUser(null);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };

    initAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ? { id: session.user.id, email: session.user.email ?? '' } : null);
      if (session?.user) {
        void fetchProfile(session.user.id);
      } else {
        setProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        return { error: error.message ?? null };
      }

      const sessionUser = data.session?.user;
      if (sessionUser) {
        setUser({ id: sessionUser.id, email: sessionUser.email ?? '' });
        await fetchProfile(sessionUser.id);
      } else {
        setUser(null);
        setProfile(null);
      }

      return { error: null };
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Unable to sign in right now.' };
    }
  };

  const signUp = async (email: string, password: string, fullName: string, role: Role = 'user', phone = '') => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } },
      });

      if (error) {
        return { error: error.message ?? null };
      }

      const userId = data.user?.id;
      if (!userId) {
        return { error: 'Unable to create your account. Please try again.' };
      }

      const profilePayload = {
        id: userId,
        full_name: fullName,
        avatar_url: '',
        phone,
        role,
        language: getLanguage(),
        theme: 'pink' as const,
        referral_code: `SOUL-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
        referred_by: '',
        reward_points: 0,
      };

      const { error: profileError } = await supabase.from('profiles').upsert(profilePayload, { onConflict: 'id' });

      if (profileError) {
        return { error: profileError.message ?? null };
      }

      return { error: null };
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Unable to sign up right now.' };
    }
  };

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
    } finally {
      setUser(null);
      setProfile(null);
    }
  };

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) return;
    try {
      const { data } = await supabase
        .from('profiles')
        .update(updates as never)
        .eq('id', user.id)
        .select()
        .maybeSingle();
      if (data) setProfile(data as Profile);
    } catch {
      // Ignore profile update failures so the app remains usable.
    }
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signIn, signUp, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}