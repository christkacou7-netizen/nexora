import {
  createContext, useContext, useEffect, useState, type ReactNode,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

interface AuthContextValue {
  status: AuthStatus;
  session: Session | null;
  user: User | null;
  authEnabled: boolean;
  signUp: (email: string, password: string, firstName: string, lastName: string) => Promise<{ error?: string; needsConfirmation: boolean }>;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error?: string; sent: boolean }>;
  updatePassword: (newPassword: string) => Promise<{ error?: string; updated: boolean }>;
  updateEmail: (newEmail: string) => Promise<{ error?: string; updated: boolean; needsConfirmation: boolean }>;
  updateName: (firstName: string, lastName: string) => Promise<{ error?: string; updated: boolean }>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function friendlyError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes('invalid login credentials')) {
    return 'E-mail ou mot de passe incorrect.';
  }
  if (m.includes('email link is invalid') || m.includes('expired') || m.includes('otp has expired') || m.includes('already been used')) {
    return 'Ce lien de réinitialisation est invalide, expiré ou déjà utilisé. Veuillez en demander un nouveau.';
  }
  if (m.includes('user already registered') || m.includes('already been registered')) {
    return 'Un compte existe déjà avec cette adresse e-mail.';
  }
  if (m.includes('different from the old')) {
    return 'Le nouveau mot de passe doit être différent de l’ancien.';
  }
  if (m.includes('password') && (m.includes('short') || m.includes('least'))) {
    return 'Le mot de passe doit contenir au moins 6 caractères.';
  }
  if (m.includes('rate limit') || m.includes('too many') || m.includes('request limit') || m.includes('seconds')) {
    return 'Trop de tentatives. Veuillez patienter un instant avant de réessayer.';
  }
  if (m.includes('valid email') || m.includes('invalid format')) {
    return 'Veuillez saisir une adresse e-mail valide.';
  }
  if (m.includes('email not confirmed')) {
    return 'Votre adresse e-mail n’a pas encore été confirmée.';
  }
  if (m.includes('new email')) {
    return 'Cette nouvelle adresse e-mail ne peut pas être utilisée.';
  }
  if (m.includes('same email') || m.includes('different email')) {
    return 'Veuillez saisir une adresse e-mail différente de l’actuelle.';
  }
  if (m.includes('session') && m.includes('missing') || m.includes('not logged in') || m.includes('no session')) {
    return 'Votre session a expiré. Veuillez vous reconnecter.';
  }
  if (m.includes('failed to fetch') || m.includes('network') || m.includes('fetch')) {
    return 'Connexion au service indisponible. Vérifiez votre connexion et réessayez.';
  }
  return message;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [status, setStatus] = useState<AuthStatus>('loading');

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setStatus('unauthenticated');
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setStatus(data.session ? 'authenticated' : 'unauthenticated');
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      // Wrapped to avoid deadlocking the synchronous callback.
      (async () => {
        setSession(nextSession);
        setStatus(nextSession ? 'authenticated' : 'unauthenticated');
      })();
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signUp: AuthContextValue['signUp'] = async (email, password, firstName, lastName) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
          full_name: `${firstName} ${lastName}`.trim(),
        },
      },
    });
    if (error) return { error: friendlyError(error.message), needsConfirmation: false };
    return { needsConfirmation: !data.session };
  };

  const signIn: AuthContextValue['signIn'] = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: friendlyError(error.message) };
    return {};
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  const resetPassword: AuthContextValue['resetPassword'] = async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`,
    });
    if (error) return { error: friendlyError(error.message), sent: false };
    return { sent: true };
  };

  const updatePassword: AuthContextValue['updatePassword'] = async (newPassword) => {
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) return { error: friendlyError(error.message), updated: false };
    return { updated: true };
  };

  const updateEmail: AuthContextValue['updateEmail'] = async (newEmail) => {
    const { data, error } = await supabase.auth.updateUser({ email: newEmail });
    if (error) return { error: friendlyError(error.message), updated: false, needsConfirmation: false };
    return { updated: true, needsConfirmation: data?.user?.new_email !== undefined };
  };

  const updateName: AuthContextValue['updateName'] = async (firstName, lastName) => {
    const { error } = await supabase.auth.updateUser({
      data: {
        first_name: firstName,
        last_name: lastName,
        full_name: `${firstName} ${lastName}`.trim(),
      },
    });
    if (error) return { error: friendlyError(error.message), updated: false };
    return { updated: true };
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        status,
        authEnabled: isSupabaseConfigured,
        signUp,
        signIn,
        signOut,
        resetPassword,
        updatePassword,
        updateEmail,
        updateName,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
