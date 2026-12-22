import { Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import type { ReactNode } from 'react';

interface Props {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}

export default function AuthLayout({ title, subtitle, children, footer }: Props) {
  const { authEnabled } = useAuth();

  return (
    <section className="relative overflow-hidden bg-night-950 py-16 text-white sm:py-20">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(700px 300px at 50% 0%, rgba(43,138,240,0.25), transparent 70%)' }}
      />
      <div className="container-app relative flex max-w-md flex-col items-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-glow-500 shadow-glow">
          <Zap size={24} />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold">{title}</h1>
        <p className="mt-2 text-center text-sm text-white/60">{subtitle}</p>

        {!authEnabled && (
          <p className="mt-6 w-full rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-2.5 text-center text-xs text-amber-200">
            Service de comptes en cours de connexion — réessayez dans un instant.
          </p>
        )}

        <div className="mt-8 w-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
          {children}
        </div>

        {footer && (
          <div className="mt-6 text-center text-sm text-white/60">{footer}</div>
        )}

        <p className="mt-4 text-center text-xs text-white/40">
          <Link to="/" className="hover:text-white/70">Retour à l’accueil</Link>
        </p>
      </div>
    </section>
  );
}
