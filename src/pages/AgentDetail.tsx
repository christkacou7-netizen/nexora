import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft, Star, CheckCircle2, ShoppingCart, Lock, Sparkles, Bot,
} from 'lucide-react';
import AgentCard from '@/components/ui/AgentCard';
import { demoAgents, formatPrice } from '@/data/agents';

export default function AgentDetail() {
  const { id } = useParams<{ id: string }>();
  const agent = demoAgents.find((a) => a.id === id);

  if (!agent) {
    return (
      <section className="py-24 text-center">
        <div className="container-app">
          <Bot size={48} className="mx-auto text-night-300" />
          <h1 className="mt-4 text-2xl font-extrabold text-night-950">Agent introuvable</h1>
          <p className="mt-2 text-night-600">Cet agent n’existe pas ou n’est plus disponible.</p>
          <Link to="/marketplace" className="btn-primary mt-6">
            <ArrowLeft size={16} />
            Retour au marketplace
          </Link>
        </div>
      </section>
    );
  }

  const related = demoAgents.filter((a) => a.category === agent.category && a.id !== agent.id).slice(0, 3);

  return (
    <>
      {/* Header */}
      <section className="bg-night-950 text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(700px 300px at 60% 0%, rgba(43,138,240,0.25), transparent 70%)' }}
        />
        <div className="container-app relative py-12 sm:py-16">
          <Link to="/marketplace" className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white">
            <ArrowLeft size={16} />
            Retour au marketplace
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-3 lg:items-start">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="badge-demo">Démo</span>
                <span className="inline-flex items-center rounded-full bg-glow-500/15 px-3 py-1 text-xs font-semibold text-glow-300">
                  {agent.specialty}
                </span>
                <span className="flex items-center gap-1 text-sm text-amber-300">
                  <Star size={15} fill="currentColor" />
                  {agent.rating.toFixed(1)}
                </span>
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">{agent.name}</h1>
              <p className="mt-4 max-w-2xl leading-relaxed text-white/70">{agent.description}</p>
            </div>

            {/* Purchase card */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur lg:sticky lg:top-24">
              <p className="text-sm text-white/60">Prix</p>
              <p className="mt-1 text-3xl font-extrabold">{formatPrice(agent.price)}</p>
              <p className="mt-1 text-xs text-white/50">Exemple de démonstration — aucun paiement réel.</p>
              <button className="btn-primary mt-5 w-full">
                <ShoppingCart size={16} />
                Acquérir cet agent
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-white/50">
                <Lock size={12} />
                Les achats seront activés à l'étape paiements
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-14">
        <div className="container-app grid gap-10 lg:grid-cols-2">
          <div>
            <p className="section-label">Fonctionnalités</p>
            <h2 className="mt-2 text-2xl font-extrabold text-night-950">Ce que l'agent sait faire</h2>
            <div className="mt-6 space-y-4">
              {agent.features.map((f, i) => (
                <div key={i} className="card flex gap-4 p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-night-50 text-glow-600">
                    <Sparkles size={18} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-night-950">{f.title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-night-700">{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="section-label">Avantages</p>
            <h2 className="mt-2 text-2xl font-extrabold text-night-950">Pourquoi le choisir</h2>
            <div className="mt-6 rounded-2xl bg-night-50 p-6">
              <ul className="space-y-3">
                {agent.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-night-800">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-500" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-night-50 py-14">
          <div className="container-app">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-xl font-extrabold text-night-950">Agents similaires</h2>
              <Link to="/marketplace" className="text-sm font-semibold text-glow-600 hover:underline">
                Tout voir →
              </Link>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <AgentCard key={a.id} agent={a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
