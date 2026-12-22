import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Loader2, Lock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface Props {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: Props) {
  const { status, authEnabled } = useAuth();
  const location = useLocation();

  if (status === 'loading') {
    return (
      <section className="py-32 text-center">
        <Loader2 size={32} className="mx-auto animate-spin text-glow-500" />
        <p className="mt-4 text-sm text-night-600">Chargement de votre espace…</p>
      </section>
    );
  }

  if (status !== 'authenticated') {
    return (
      <section className="py-24 text-center">
        <div className="container-app max-w-md">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-night-50 text-glow-600">
            <Lock size={24} />
          </span>
          <h1 className="mt-5 text-2xl font-extrabold text-night-950">Accès réservé</h1>
          <p className="mt-3 text-night-700">
            {authEnabled
              ? 'Connectez-vous pour accéder à cet espace privé.'
              : 'Cet espace sera accessible une fois le service de comptes connecté.'}
          </p>
          {authEnabled && (
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/login" state={{ from: location.pathname }} className="btn-primary">
                Se connecter
              </Link>
              <Link to="/signup" className="btn-secondary">Créer un compte</Link>
            </div>
          )}
        </div>
      </section>
    );
  }

  return <>{children}</>;
}
