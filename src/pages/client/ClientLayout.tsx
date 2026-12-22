import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  LayoutDashboard, Bot, Store, CreditCard, UserCircle2, LogOut, Loader2, Zap,
} from 'lucide-react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/context/AuthContext';

const navItems = [
  { to: '/espace-client', key: 'dashboard', icon: LayoutDashboard, label: 'Tableau de bord', end: true },
  { to: '/espace-client/agents', key: 'agents', icon: Bot, label: 'Mes agents IA', end: false },
  { to: '/marketplace', key: 'catalogue', icon: Store, label: 'Catalogue', end: false },
  { to: '/espace-client/abonnement', key: 'subscription', icon: CreditCard, label: 'Mon abonnement', end: false },
  { to: '/profil', key: 'profile', icon: UserCircle2, label: 'Mon profil', end: false },
] as const;

function ClientNav() {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleSignOut = async () => {
    setLoggingOut(true);
    await signOut();
    navigate('/');
  };

  return (
    <div className="border-b border-night-100 bg-white">
      <div className="container-app">
        <nav className="flex gap-1 overflow-x-auto py-3 -mx-1 px-1 sm:justify-center" aria-label="Espace client">
          {navItems.map((item) => (
            <NavLink
              key={item.key}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-night-950 text-white'
                    : 'text-night-700 hover:bg-night-50 hover:text-night-950'
                }`
              }
            >
              <item.icon size={16} />
              {item.label}
            </NavLink>
          ))}
          <button
            onClick={handleSignOut}
            disabled={loggingOut}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-60"
          >
            {loggingOut ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} />}
            Déconnexion
          </button>
        </nav>
      </div>
    </div>
  );
}

export default function ClientLayout() {
  return (
    <ProtectedRoute>
      <div className="min-h-[60vh]">
        {/* Compact banner */}
        <div className="bg-night-950 py-6 text-white">
          <div className="container-app flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-glow-500 shadow-glow">
              <Zap size={18} />
            </span>
            <div>
              <p className="text-sm font-bold">Espace client NEXORA AI</p>
              <p className="text-xs text-white/60">Votre centre de gestion des agents et de votre compte</p>
            </div>
          </div>
        </div>
        <ClientNav />
        <main className="py-10">
          <div className="container-app">
            <Outlet />
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
