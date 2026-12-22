import { Link } from 'react-router-dom';
import { ArrowRight, Star, Download, FileText } from 'lucide-react';
import { formatPrice, type Agent } from '@/data/agents';

export default function AgentCard({ agent }: { agent: Agent }) {
  return (
    <Link
      to={`/agents/${agent.id}`}
      className="card group flex flex-col overflow-hidden hover:shadow-cardHover hover:-translate-y-1"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={agent.image}
          alt={agent.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night-950/50 to-transparent" />
        {agent.demo && <span className="badge-demo absolute left-3 top-3">Démo</span>}
        {agent.price === 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
            Gratuit
          </span>
        )}
        <p className="absolute bottom-3 left-3 text-xs font-semibold uppercase tracking-wide text-white/90">
          {agent.specialty}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-snug text-night-950">{agent.name}</h3>
          <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-amber-500">
            <Star size={13} fill="currentColor" />
            {agent.rating.toFixed(1)}
          </span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-night-700/80 line-clamp-3">
          {agent.description}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-night-100 pt-4">
          <span className="text-sm font-bold text-night-950">{formatPrice(agent.price)}</span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-glow-600">
            Consulter
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
