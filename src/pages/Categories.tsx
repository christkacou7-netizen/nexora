import { Link } from 'react-router-dom';
import {
  ArrowRight, Bot, Megaphone, TrendingUp, Building2, LineChart, FolderKanban,
  Headset, Users, GraduationCap, Code2, Workflow, Palette,
} from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import { demoAgents, categories } from '@/data/agents';

const iconMap: Record<string, typeof Bot> = {
  Megaphone, TrendingUp, Building2, LineChart, FolderKanban, Headset,
  Users, GraduationCap, Code2, Workflow, Palette,
};

export default function Categories() {
  return (
    <>
      <PageHeader
        label="Catégories"
        title="Catégories d’agents IA"
        description="Chaque agent NEXORA AI est spécialisé dans un domaine précis. Explorez les catégories pour trouver l’agent adapté à votre besoin."
      />

      <section className="py-12">
        <div className="container-app space-y-14">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] ?? Bot;
            const agents = demoAgents.filter((a) => a.category === cat.id).slice(0, 3);
            return (
              <div key={cat.id} id={cat.id} className="scroll-mt-24">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-glow-500 text-white shadow-glow">
                      <Icon size={24} />
                    </span>
                    <div>
                      <h2 className="text-xl font-bold text-night-950">{cat.name}</h2>
                      <p className="text-sm text-night-600">{cat.description}</p>
                    </div>
                  </div>
                  <Link
                    to="/marketplace"
                    className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-glow-600 hover:underline sm:inline-flex"
                  >
                    Voir dans le marketplace
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {agents.length > 0 ? (
                    agents.map((a) => (
                      <Link
                        key={a.id}
                        to={`/agents/${a.id}`}
                        className="card group flex items-center gap-4 p-4 hover:shadow-cardHover hover:-translate-y-0.5"
                      >
                        <img src={a.image} alt="" className="h-14 w-14 shrink-0 rounded-xl object-cover" loading="lazy" />
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-night-950">{a.name}</p>
                          <p className="truncate text-xs text-night-600">{a.specialty} · {a.rating.toFixed(1)} ★</p>
                        </div>
                        <ArrowRight size={16} className="ml-auto shrink-0 text-glow-500 transition-transform group-hover:translate-x-1" />
                      </Link>
                    ))
                  ) : (
                    <div className="rounded-xl border border-dashed border-night-200 p-5 text-sm text-night-500 sm:col-span-2 lg:col-span-3">
                      Agents en préparation pour cette catégorie — bientôt disponibles.
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
