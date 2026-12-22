import { useMemo, useState } from 'react';
import { Search, X, Download, BookOpen, Sparkles, MousePointerClick } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import TemplateCard from '@/components/ui/TemplateCard';
import { demoTemplates, templateCategories } from '@/data/templates';

type Sort = 'name' | 'category';

export default function Library() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [sort, setSort] = useState<Sort>('name');

  const filtered = useMemo(() => {
    let list = demoTemplates.filter((t) => {
      const q = query.trim().toLowerCase();
      const matchQ = !q || t.name.toLowerCase().includes(q) || t.shortDescription.toLowerCase().includes(q);
      const matchC = category === 'all' || t.category === category;
      return matchQ && matchC;
    });
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
    if (sort === 'category') list = [...list].sort((a, b) => a.category.localeCompare(b.category, 'fr'));
    return list;
  }, [query, category, sort]);

  const categoryName = (id: string) =>
    templateCategories.find((c) => c.id === id)?.name ?? id;

  return (
    <>
      <PageHeader
        label="Bibliothèque"
        title="Ressources professionnelles gratuites"
        description="Des modèles et gabarits prêts à l’emploi pour votre activité — distincts de la marketplace d’agents IA, et accessibles sans compte."
      />

      <section className="py-12">
        <div className="container-app">
          {/* Search + sort */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-night-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une ressource…"
                className="w-full rounded-xl border border-night-200 bg-white py-3 pl-11 pr-10 text-sm text-night-950 placeholder:text-night-400 focus:border-glow-400 focus:outline-none focus:ring-2 focus:ring-glow-400/30"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-night-400 hover:text-night-800"
                  aria-label="Effacer la recherche"
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-xl border border-night-200 bg-white px-4 py-3 text-sm text-night-950 focus:border-glow-400 focus:outline-none"
              aria-label="Trier"
            >
              <option value="name">Nom (A–Z)</option>
              <option value="category">Catégorie</option>
            </select>
          </div>

          {/* Category filters */}
          <div className="mt-5 flex flex-wrap gap-2 rounded-xl border border-night-100 bg-night-50/60 p-4">
            <button
              onClick={() => setCategory('all')}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                category === 'all'
                  ? 'border-transparent bg-glow-500 text-white shadow-glow'
                  : 'border-night-200 bg-white text-night-800 hover:border-glow-400'
              }`}
            >
              Toutes
            </button>
            {templateCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                  category === c.id
                    ? 'border-transparent bg-glow-500 text-white shadow-glow'
                    : 'border-night-200 bg-white text-night-800 hover:border-glow-400'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          {/* Result count / reset */}
          <div className="mt-5 flex items-center justify-between text-sm text-night-600">
            <p>
              {filtered.length} ressource{filtered.length > 1 ? 's' : ''} affichée{filtered.length > 1 ? 's' : ''}
              {query && ` pour « ${query} »`}
            </p>
            {(query || category !== 'all') && (
              <button
                onClick={() => { setQuery(''); setCategory('all'); }}
                className="inline-flex items-center gap-1 font-semibold text-glow-600 hover:underline"
              >
                <X size={14} />
                Réinitialiser
              </button>
            )}
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((t) => (
                <TemplateCard key={t.id} template={t} categoryName={categoryName(t.category)} />
              ))}
            </div>
          ) : (
            <div className="mt-16 rounded-2xl border border-dashed border-night-200 py-16 text-center">
              <Search size={36} className="mx-auto text-night-300" />
              <p className="mt-4 text-lg font-semibold text-night-950">Aucune ressource trouvée</p>
              <p className="mt-1 text-night-600">Essayez un autre mot-clé ou sélectionnez une autre catégorie.</p>
              <button onClick={() => { setQuery(''); setCategory('all'); }} className="btn-secondary mt-6">
                Réinitialiser les filtres
              </button>
            </div>
          )}

          {/* Demo notice */}
          <div className="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
            <p className="text-sm font-semibold text-amber-800">Contenus de démonstration</p>
            <p className="mx-auto mt-1.5 max-w-2xl text-sm leading-relaxed text-amber-700">
              Ces ressources illustrent la future bibliothèque NEXORA AI. Les fichiers définitifs
              (téléchargeables) seront disponibles à l’activation du stockage de fichiers — les fiches
              sont déjà consultables intégralement.
            </p>
          </div>

          {/* Value props */}
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { icon: Download, title: 'Prêts à l’emploi', text: 'Des modèles structurés que vous adaptez à votre activité en quelques minutes.' },
              { icon: BookOpen, title: 'Guidés pas à pas', text: 'Chaque ressource explique son objectif, son utilisation et un exemple concret.' },
              { icon: Sparkles, title: 'Gratuit et sans compte', text: 'Consultez et utilisez les ressources librement, sans inscription.' },
            ].map((r, i) => (
              <div key={i} className="card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-night-50 text-glow-600">
                  <r.icon size={20} />
                </span>
                <h3 className="mt-4 font-semibold text-night-950">{r.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-night-700">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
