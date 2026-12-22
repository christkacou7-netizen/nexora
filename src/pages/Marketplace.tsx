import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import AgentCard from '@/components/ui/AgentCard';
import { demoAgents, categories } from '@/data/agents';

type Sort = 'popular' | 'price-asc' | 'price-desc' | 'name';

export default function Marketplace() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [sort, setSort] = useState<Sort>('popular');
  const [showFilters, setShowFilters] = useState(true);

  const filtered = useMemo(() => {
    let list = demoAgents.filter((a) => {
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.specialty.toLowerCase().includes(q);
      const matchC = category === 'all' || a.category === category;
      return matchQ && matchC;
    });
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
    if (sort === 'popular') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [query, category, sort]);

  return (
    <>
      <PageHeader
        label="Marketplace"
        title="Tous les agents IA"
        description="Parcourez le catalogue d'agents NEXORA AI. Données de démonstration — le catalogue réel sera disponible au lancement."
      />

      <section className="py-12">
        <div className="container-app">
          {/* Search + controls */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-night-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un agent, une spécialité…"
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
            <div className="flex gap-3">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="rounded-xl border border-night-200 bg-white px-4 py-3 text-sm text-night-950 focus:border-glow-400 focus:outline-none"
                aria-label="Trier"
              >
                <option value="popular">Les mieux notés</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="name">Nom (A–Z)</option>
              </select>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition lg:hidden ${
                  showFilters ? 'border-glow-400 bg-glow-500/10 text-glow-600' : 'border-night-200 bg-white text-night-800'
                }`}
              >
                <SlidersHorizontal size={16} />
                Catégories
              </button>
            </div>
          </div>

          {/* Category filters */}
          <div className={`${showFilters ? 'block' : 'hidden'} mt-5 lg:block`}>
            <div className="flex flex-wrap gap-2 rounded-xl border border-night-100 bg-night-50/60 p-4">
              <button
                onClick={() => setCategory('all')}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  category === 'all'
                    ? 'bg-glow-500 text-white shadow-glow'
                    : 'bg-white text-night-800 border border-night-200 hover:border-glow-400'
                }`}
              >
                Toutes
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    category === c.id
                      ? 'bg-glow-500 text-white shadow-glow'
                      : 'bg-white text-night-800 border border-night-200 hover:border-glow-400'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Result count / reset */}
          <div className="mt-5 flex items-center justify-between text-sm text-night-600">
            <p>
              {filtered.length} agent{filtered.length > 1 ? 's' : ''} affiché{filtered.length > 1 ? 's' : ''}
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
              {filtered.map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          ) : (
            <div className="mt-16 rounded-2xl border border-dashed border-night-200 py-16 text-center">
              <Search size={36} className="mx-auto text-night-300" />
              <p className="mt-4 text-lg font-semibold text-night-950">Aucun agent trouvé</p>
              <p className="mt-1 text-night-600">Essayez un autre mot-clé ou sélectionnez une autre catégorie.</p>
              <button onClick={() => { setQuery(''); setCategory('all'); }} className="btn-secondary mt-6">
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
