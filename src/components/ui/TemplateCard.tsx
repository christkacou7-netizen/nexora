import { Link } from 'react-router-dom';
import { ArrowRight, Download, MousePointerClick, FileText } from 'lucide-react';
import type { Template } from '@/data/templates';

interface Props {
  template: Template;
  categoryName: string;
}

export default function TemplateCard({ template, categoryName }: Props) {
  return (
    <Link
      to={`/bibliotheque/${template.id}`}
      className="card group flex flex-col overflow-hidden hover:shadow-cardHover hover:-translate-y-1"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={template.image}
          alt={template.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night-950/50 to-transparent" />
        {template.demo && <span className="badge-demo absolute left-3 top-3">Démo</span>}
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase text-night-800">
          Gratuit
        </span>
        <p className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-white/90">
          <FileText size={12} />
          {template.format}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-glow-600">{categoryName}</p>
        <h3 className="mt-1.5 font-semibold leading-snug text-night-950">{template.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-night-700/80 line-clamp-3">
          {template.shortDescription}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-night-100 pt-4">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-glow-600">
            {template.type === 'download' ? <Download size={15} /> : <MousePointerClick size={15} />}
            {template.type === 'download' ? 'Télécharger' : 'Utiliser gratuitement'}
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-night-700 group-hover:text-glow-600">
            Découvrir
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
