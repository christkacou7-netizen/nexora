import { Link } from 'react-router-dom';
import { Globe2, ShieldCheck, Zap, Users, Target, Eye } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';

export default function About() {
  return (
    <>
      <PageHeader
        label="À propos"
        title="Notre vision"
        description="NEXORA AI est conçue comme une plateforme internationale d'agents d'intelligence artificielle, au service des entreprises et des indépendants du monde entier."
        dark
      />

      <section className="py-16">
        <div className="container-app">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="section-label">Mission</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-night-950">
                Rendre l'IA accessible à tous
              </h2>
              <p className="mt-4 leading-relaxed text-night-700">
                Notre ambition est simple : permettre à chacun — entrepreneur, équipe ou grande
                entreprise — de profiter de la puissance des agents IA, sans expertise technique.
                NEXORA AI réunira un catalogue d'agents spécialisés, prêts à l'emploi et faciles
                à déployer.
              </p>
              <p className="mt-4 leading-relaxed text-night-700">
                Le projet est en construction. Chaque étape — structure, marketplace, comptes
                utilisateurs, puis fonctionnalités avancées — sera livrée progressivement pour
                garantir une plateforme fiable et aboutie.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: Target, title: 'Simplicité', text: 'Une expérience claire, sans jargon technique.' },
                { icon: ShieldCheck, title: 'Confiance', text: 'Sécurité et transparence dès la conception.' },
                { icon: Globe2, title: 'International', text: 'Pensé pour le monde, en français et en anglais.' },
                { icon: Zap, title: 'Performance', text: 'Des agents efficaces et immédiatement utiles.' },
              ].map((v, i) => (
                <div key={i} className="card p-6">
                  <v.icon size={22} className="text-glow-600" />
                  <h3 className="mt-3 font-semibold text-night-950">{v.title}</h3>
                  <p className="mt-1 text-sm text-night-700">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-night-50 py-16">
        <div className="container-app">
          <div className="text-center">
            <p className="section-label">Feuille de route</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-night-950">Où en est NEXORA AI</h2>
          </div>
          <div className="mx-auto mt-10 max-w-2xl space-y-4">
            {[
              { step: 'Étape 1', title: 'Structure, design et navigation', done: true },
              { step: 'Étape 2', title: 'Catalogue d’agents et marketplace complète', done: false },
              { step: 'Étape 3', title: 'Comptes utilisateurs et espaces sécurisés', done: false },
              { step: 'Étape 4', title: 'Paiements et intégrations IA réelles', done: false },
            ].map((r, i) => (
              <div key={i} className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-card">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  r.done ? 'bg-emerald-100 text-emerald-700' : 'bg-night-100 text-night-500'
                }`}>
                  {r.done ? '✓' : i + 1}
                </span>
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-night-500">{r.step}</p>
                  <p className="font-semibold text-night-950">{r.title}</p>
                </div>
                <span className={`badge-coming ${r.done ? '!bg-emerald-100 !text-emerald-700' : ''}`}>
                  {r.done ? 'Terminé' : 'À venir'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-app text-center">
          <Users size={36} className="mx-auto text-glow-600" />
          <h2 className="mt-4 text-2xl font-extrabold text-night-950">Rejoignez l'aventure dès maintenant</h2>
          <p className="mx-auto mt-3 max-w-xl text-night-700">
            Créez votre compte pour être informé du lancement et préparer votre espace.
          </p>
          <Link to="/signup" className="btn-primary mt-6">Créer un compte</Link>
        </div>
      </section>
    </>
  );
}
