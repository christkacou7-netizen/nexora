import { Link } from 'react-router-dom';
import {
  Zap, Sparkles, ShieldCheck, Globe2, ArrowRight, ArrowRight as CarouselArrow, Search,
  Bot, Megaphone, TrendingUp, Building2, LineChart, FolderKanban, Headset,
  Users, GraduationCap, Code2, Workflow, Palette,
  MousePointerClick, Settings2, Rocket,
} from 'lucide-react';
import AgentCard from '@/components/ui/AgentCard';
import { demoAgents, categories } from '@/data/agents';

const iconMap: Record<string, typeof Bot> = {
  Megaphone, TrendingUp, Building2, LineChart, FolderKanban, Headset,
  Users, GraduationCap, Code2, Workflow, Palette,
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-night-950 text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(900px 400px at 70% 10%, rgba(43,138,240,0.30), transparent 70%), radial-gradient(700px 300px at 20% 80%, rgba(43,138,240,0.18), transparent 70%)',
          }}
        />
        <div className="container-app relative py-24 sm:py-32">
          <div className="max-w-3xl animate-fadeIn">
            <span className="inline-flex items-center gap-2 rounded-full border border-glow-400/30 bg-glow-500/10 px-4 py-1.5 text-xs font-semibold text-glow-300">
              <Sparkles size={14} />
              La prochaine génération d’agents IA
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Des agents d'intelligence artificielle <span className="text-glow-400">au service de votre ambition</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              NEXORA AI est la future plateforme internationale qui vous permettra de découvrir,
              d'acquérir et de déployer des agents IA spécialisés — pour automatiser, accélérer
              et développer votre activité.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/marketplace" className="btn-primary">
                <Bot size={18} />
                Découvrir les agents
              </Link>
              <Link to="/about" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-glow-400 hover:text-glow-300 active:scale-95">
                Explorer NEXORA AI
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="container-app">
          <div className="text-center">
            <p className="section-label">Catégories d’agents</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-night-950 sm:text-4xl">
              Une spécialité pour chaque besoin
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-night-700">
              Des agents pensés pour des missions précises — de la vente à la créativité, trouvez la spécialité qu’il vous faut.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((cat) => {
              const Icon = iconMap[cat.icon] ?? Bot;
              return (
                <Link
                  key={cat.id}
                  to={`/categories#${cat.id}`}
                  className="card group p-5 hover:shadow-cardHover hover:-translate-y-1"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-night-50 text-glow-600 transition group-hover:bg-glow-500 group-hover:text-white">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-4 font-semibold text-night-950">{cat.name}</h3>
                  <p className="mt-1 text-sm text-night-700">{cat.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-glow-600">
                    Explorer
                    <CarouselArrow size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-night-50 py-20">
        <div className="container-app">
          <div className="text-center">
            <p className="section-label">Fonctionnement</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-night-950 sm:text-4xl">
              Trois étapes, un agent opérationnel
            </h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { icon: MousePointerClick, title: '1. Choisissez', text: 'Parcourez le marketplace et sélectionnez l’agent adapté à votre besoin.' },
              { icon: Settings2, title: '2. Personnalisez', text: 'Configurez l’agent avec vos informations, vos règles et votre ton.' },
              { icon: Rocket, title: '3. Déployez', text: 'Activez l’agent et suivez ses résultats depuis votre espace client.' },
            ].map((step, i) => (
              <div key={i} className="relative rounded-2xl bg-white p-8 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-glow-500 text-white shadow-glow">
                  <step.icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-night-950">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-night-700">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-20">
        <div className="container-app">
          <div className="text-center">
            <p className="section-label">Avantages</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-night-950 sm:text-4xl">
              Pourquoi choisir NEXORA AI
            </h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { icon: Globe2, title: 'Plateforme internationale', text: 'Pensée pour un usage mondial, avec une interface disponible en français et en anglais.' },
              { icon: ShieldCheck, title: 'Confiance et sécurité', text: 'Une architecture conçue pour protéger vos données et celles de vos clients.' },
              { icon: Zap, title: 'Rapidité d’exécution', text: 'Des agents prêts à l’emploi, opérationnels en quelques minutes plutôt qu’en semaines.' },
            ].map((adv, i) => (
              <div key={i} className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-night-50 text-glow-600">
                  <adv.icon size={26} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-night-950">{adv.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-night-700">{adv.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preview agents */}
      <section className="bg-night-950 py-20 text-white">
        <div className="container-app">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-label !text-glow-300">Aperçu</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Quelques agents de démonstration
              </h2>
              <p className="mt-3 max-w-xl text-sm text-white/60">
                Exemples fictifs pour illustrer le futur catalogue — aucune vente réelle.
              </p>
            </div>
            <Link to="/marketplace" className="btn-primary">
              Voir tout le marketplace
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {demoAgents.filter((a) => ['marketing', 'vente', 'finance', 'automatisation'].includes(a.category)).slice(0, 4).map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container-app">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-night-900 to-night-950 p-10 text-center text-white sm:p-16">
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{ background: 'radial-gradient(500px 200px at 50% 0%, rgba(43,138,240,0.4), transparent 70%)' }}
            />
            <div className="relative">
              <Search className="mx-auto h-10 w-10 text-glow-400" />
              <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">Prêt à rencontrer votre futur agent IA ?</h2>
              <p className="mx-auto mt-3 max-w-xl text-white/70">
                Créez votre compte dès maintenant et soyez prêt pour le lancement de la plateforme.
              </p>
              <Link to="/signup" className="btn-primary mt-7">
                Créer un compte
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
