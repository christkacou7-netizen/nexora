import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bot, CheckCircle2, Clock, PauseCircle, Sparkles, ArrowRight, Loader2, AlertCircle,
} from 'lucide-react';
import {
  fetchMyAgents, type ClientAgent, type Result,
} from '@/lib/clientData';

const statusStyles: Record<ClientAgent['status'], { label: string; cls: string; icon: typeof CheckCircle2 }> = {
  active: { label: 'Actif', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: CheckCircle2 },
  pending: { label: 'En attente', cls: 'bg-amber-50 text-amber-700 border-amber-200', icon: Clock },
  suspended: { label: 'Suspendu', cls: 'bg-red-50 text-red-700 border-red-200', icon: PauseCircle },
};

export default function MyAgents() {
  const [agents, setAgents] = useState<Result<ClientAgent[]>>({ state: 'loading' });

  useEffect(() => {
    fetchMyAgents().then(setAgents);
  }, []);

  if (agents.state === 'loading') {
    return (
      <div className="py-20 text-center">
        <Loader2 size={30} className="mx-auto animate-spin text-glow-500" />
        <p className="mt-4 text-sm text-night-600">Chargement de vos agents…</p>
      </div>
    );
  }

  if (agents.state === 'unavailable') {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center">
        <AlertCircle size={28} className="mx-auto text-amber-600" />
        <h1 className="mt-3 text-lg font-bold text-amber-900">Données d’agents indisponibles</h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-amber-800">
          La connexion aux données de votre compte n’est pas encore active. Cette section
          affichera vos agents dès le branchement de la base — aucune donnée n’est inventée
          en attendant.
        </p>
        <Link to="/marketplace" className="btn-primary mt-6">Explorer le catalogue</Link>
      </div>
    );
  }

  const list = agents.data ?? [];

  return (
    <div className="space-y-8">
      <div>
        <p className="section-label">Mes agents IA</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-night-950">Vos agents acquis</h1>
        <p className="mt-2 text-sm text-night-600">
          {list.length > 0
            ? `${list.length} agent${list.length > 1 ? 's' : ''} rattaché${list.length > 1 ? 's' : ''} à votre compte.`
            : 'Aucun agent pour le moment.'}
        </p>
      </div>

      {list.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-night-300 bg-night-50/60 p-10 text-center">
          <Bot size={36} className="mx-auto text-night-300" />
          <h2 className="mt-4 text-lg font-bold text-night-950">Aucun agent acquis</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-night-700">
            Les agents que vous acquerrez sur la plateforme apparaîtront ici, avec leur statut
            et leurs fonctionnalités.
          </p>
          <Link to="/marketplace" className="btn-primary mt-6">
            Découvrir les agents
            <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((agent) => {
            const st = statusStyles[agent.status] ?? statusStyles.pending;
            const StatusIcon = st.icon;
            return (
              <div key={agent.id} className="card flex flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-night-50 text-glow-600">
                    <Bot size={18} />
                  </span>
                  <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${st.cls}`}>
                    <StatusIcon size={12} />
                    {st.label}
                  </span>
                </div>
                <h3 className="mt-4 font-bold text-night-950">{agent.name}</h3>
                {agent.description && (
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-night-700">{agent.description}</p>
                )}
                {agent.features && agent.features.length > 0 && (
                  <ul className="mt-3 space-y-1">
                    {agent.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-xs text-night-600">
                        <Sparkles size={12} className="mt-0.5 shrink-0 text-glow-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
                {agent.status === 'active' && (
                  <button className="btn-primary mt-4 w-full !text-sm">Ouvrir l’agent</button>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="rounded-2xl border border-dashed border-night-300 bg-night-50/60 p-8 text-center">
        <Sparkles size={22} className="mx-auto text-glow-600" />
        <p className="mt-2 text-sm text-night-700">
          Les agents créés via la NEXORA AI Factory rejoindront automatiquement cette page.
        </p>
      </div>
    </div>
  );
}
