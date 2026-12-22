import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bot, CreditCard, UserCircle2, Store, Sparkles, ShieldCheck, ArrowRight, Clock,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import {
  fetchMyAgents, fetchSubscription, fetchProfile,
  type ClientAgent, type ClientSubscription, type ClientProfile, type Result,
} from '@/lib/clientData';

const shortcuts = [
  { to: '/espace-client/agents', icon: Bot, label: 'Mes agents IA', text: 'Consultez et lancez vos agents.' },
  { to: '/marketplace', icon: Store, label: 'Catalogue', text: 'Découvrez les agents disponibles.' },
  { to: '/espace-client/abonnement', icon: CreditCard, label: 'Mon abonnement', text: 'Suivez votre offre et son statut.' },
  { to: '/profil', icon: UserCircle2, label: 'Mon profil', text: 'Informations, langue et sécurité.' },
];

export default function ClientDashboard() {
  const { user } = useAuth();
  const [agents, setAgents] = useState<Result<ClientAgent[]>>({ state: 'loading' });
  const [subscription, setSubscription] = useState<Result<ClientSubscription>>({ state: 'loading' });
  const [profile, setProfile] = useState<Result<ClientProfile | null>>({ state: 'loading' });

  useEffect(() => {
    fetchMyAgents().then(setAgents);
    fetchSubscription().then(setSubscription);
    fetchProfile().then(setProfile);
  }, []);

  const meta = (user?.user_metadata ?? {}) as Record<string, string | undefined>;
  const profileName = profile.state === 'ready' && profile.data ? (profile.data.full_name ?? '') : '';
  const displayName = profileName || meta.full_name || '';
  const firstName = displayName.split(' ')[0] ?? '';

  const ownedCount = agents.state === 'ready' ? (agents.data?.length ?? 0) : null;
  const recent = agents.state === 'ready' ? (agents.data ?? []).slice(0, 3) : [];

  return (
    <div className="space-y-10">
      {/* Welcome */}
      <div>
        <p className="section-label">Tableau de bord</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-night-950">
          {firstName ? `Bonjour, ${firstName}` : 'Bonjour'}
        </h1>
        <p className="mt-2 flex items-center gap-2 text-sm text-night-600">
          <ShieldCheck size={15} className="text-emerald-600" />
          Connecté en tant que {user?.email ?? '—'}
        </p>
      </div>

      {/* Overview cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-night-50 text-glow-600">
            <Bot size={20} />
          </span>
          <p className="mt-4 text-sm text-night-600">Agents IA possédés</p>
          {ownedCount === null ? (
            <p className="mt-1 text-xs text-night-500">Bases de données en attente de connexion.</p>
          ) : (
            <p className="mt-1 text-3xl font-extrabold text-night-950">{ownedCount}</p>
          )}
        </div>

        <div className="card p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-night-50 text-glow-600">
            <CreditCard size={20} />
          </span>
          <p className="mt-4 text-sm text-night-600">Abonnement</p>
          {subscription.state === 'ready' && subscription.data ? (
            <>
              <p className="mt-1 font-bold text-night-950">{subscription.data.plan_name}</p>
              <p className="text-xs capitalize text-night-600">Statut : {subscription.data.status}</p>
            </>
          ) : (
            <p className="mt-1 text-sm font-semibold text-night-800">
              Aucun abonnement actif
            </p>
          )}
          {subscription.state !== 'ready' && (
            <p className="mt-1 text-xs text-night-500">Les données d’abonnement seront affichées ici.</p>
          )}
        </div>

        <div className="card p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-night-50 text-glow-600">
            <Clock size={20} />
          </span>
          <p className="mt-4 text-sm text-night-600">Agents récemment utilisés</p>
          {recent.length > 0 ? (
            <ul className="mt-2 space-y-1.5">
              {recent.map((a) => (
                <li key={a.id} className="text-sm font-medium text-night-900">{a.name}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-xs text-night-500">Aucune utilisation enregistrée pour le moment.</p>
          )}
        </div>
      </div>

      {/* Shortcuts */}
      <div>
        <h2 className="text-lg font-bold text-night-950">Accès rapide</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shortcuts.map((s) => (
            <Link
              key={s.label}
              to={s.to}
              className="card group p-5 hover:shadow-cardHover hover:-translate-y-0.5"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-night-50 text-glow-600 transition group-hover:bg-glow-500 group-hover:text-white">
                <s.icon size={18} />
              </span>
              <p className="mt-3 font-semibold text-night-950">{s.label}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-night-600">{s.text}</p>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-glow-600">
                Ouvrir
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Factory placeholder */}
      <div className="rounded-2xl border border-dashed border-night-300 bg-night-50/60 p-8 text-center">
        <Sparkles size={24} className="mx-auto text-glow-600" />
        <h2 className="mt-3 text-lg font-bold text-night-950">NEXORA AI Factory — à venir</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-night-700">
          Vos futurs agents personnalisés, créés via la NEXORA AI Factory, apparaîtront
          automatiquement dans « Mes agents IA » dès leur déploiement.
        </p>
      </div>
    </div>
  );
}
