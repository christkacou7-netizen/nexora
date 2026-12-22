import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft, Download, MousePointerClick, Target, ListChecks,
  Lightbulb, FileText, Info, CheckCircle2, FileQuestion,
} from 'lucide-react';
import { demoTemplates, templateCategories } from '@/data/templates';

export default function TemplateDetail() {
  const { id } = useParams<{ id: string }>();
  const template = demoTemplates.find((t) => t.id === id);

  if (!template) {
    return (
      <section className="py-24 text-center">
        <div className="container-app">
          <FileQuestion size={48} className="mx-auto text-night-300" />
          <h1 className="mt-4 text-2xl font-extrabold text-night-950">Ressource introuvable</h1>
          <p className="mt-2 text-night-600">Cette ressource n’existe pas ou n’est plus disponible.</p>
          <Link to="/library" className="btn-primary mt-6">
            <ArrowLeft size={16} />
            Retour à la bibliothèque
          </Link>
        </div>
      </section>
    );
  }

  const categoryName = templateCategories.find((c) => c.id === template.category)?.name ?? template.category;

  return (
    <>
      {/* Header */}
      <section className="bg-night-950 text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(700px 300px at 60% 0%, rgba(43,138,240,0.25), transparent 70%)' }}
        />
        <div className="container-app relative py-12 sm:py-16">
          <Link to="/library" className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white">
            <ArrowLeft size={16} />
            Retour à la bibliothèque
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-3 lg:items-start">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-3">
                {template.demo && <span className="badge-demo">Démo</span>}
                <span className="inline-flex items-center rounded-full bg-glow-500/15 px-3 py-1 text-xs font-semibold text-glow-300">
                  {categoryName}
                </span>
                <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                  {template.format}
                </span>
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">{template.name}</h1>
              <p className="mt-4 max-w-2xl leading-relaxed text-white/70">{template.fullDescription}</p>
            </div>

            {/* Access card */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur lg:sticky lg:top-24">
              <p className="text-sm text-white/60">Accès</p>
              <p className="mt-1 text-3xl font-extrabold">Gratuit</p>
              <p className="mt-1 text-xs text-white/50">Sans compte ni engagement.</p>
              <button className="btn-primary mt-5 w-full">
                {template.type === 'download' ? <Download size={16} /> : <MousePointerClick size={16} />}
                {template.type === 'download' ? 'Télécharger' : 'Utiliser gratuitement'}
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-white/50">
                <Info size={12} />
                Fichier définitif disponible à l’activation du stockage — contenu de démonstration
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Detail sections */}
      <section className="py-14">
        <div className="container-app grid gap-10 lg:grid-cols-2">
          <div className="space-y-10">
            <div>
              <p className="section-label">Objectif</p>
              <div className="card mt-4 flex gap-4 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-night-50 text-glow-600">
                  <Target size={18} />
                </span>
                <p className="text-sm leading-relaxed text-night-800">{template.goal}</p>
              </div>
            </div>

            <div>
              <p className="section-label">Exemple d’utilisation</p>
              <div className="card mt-4 flex gap-4 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-night-50 text-glow-600">
                  <Lightbulb size={18} />
                </span>
                <p className="text-sm leading-relaxed text-night-800">{template.example}</p>
              </div>
            </div>

            <div>
              <p className="section-label">Format disponible</p>
              <div className="card mt-4 flex items-center gap-4 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-night-50 text-glow-600">
                  <FileText size={18} />
                </span>
                <div>
                  <p className="font-semibold text-night-950">{template.format}</p>
                  <p className="text-xs text-night-600">Autres formats à venir selon vos besoins.</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="section-label">Instructions</p>
            <h2 className="mt-2 text-2xl font-extrabold text-night-950">Comment l’utiliser</h2>
            <div className="mt-6 space-y-3">
              {template.instructions.map((step, i) => (
                <div key={i} className="card flex items-start gap-4 p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-glow-500 text-sm font-bold text-white shadow-glow">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-night-800">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-night-50 py-14">
        <div className="container-app text-center">
          <CheckCircle2 size={36} className="mx-auto text-emerald-500" />
          <h2 className="mt-4 text-2xl font-extrabold text-night-950">Prêt à l’utiliser ?</h2>
          <p className="mx-auto mt-3 max-w-xl text-night-700">
            Cette ressource est gratuite et consultable intégralement. Le téléchargement direct
            sera activé avec le stockage de fichiers de la plateforme.
          </p>
          <Link to="/library" className="btn-secondary mt-6">
            <ArrowLeft size={16} />
            Découvrir les autres ressources
          </Link>
        </div>
      </section>
    </>
  );
}
