import { Link } from 'react-router-dom';
import { Zap, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-night-950 text-white">
      <div className="container-app py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-glow-500 shadow-glow">
                <Zap size={18} />
              </span>
              <span className="text-lg font-extrabold tracking-tight">
                NEXORA<span className="text-glow-400"> AI</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              La future plateforme internationale d'agents d'intelligence artificielle.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/80">Navigation</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              <li><Link to="/" className="hover:text-white transition">Accueil</Link></li>
              <li><Link to="/marketplace" className="hover:text-white transition">Marketplace</Link></li>
              <li><Link to="/library" className="hover:text-white transition">Bibliothèque gratuite</Link></li>
              <li><Link to="/about" className="hover:text-white transition">À propos</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/80">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              <li className="flex items-center gap-2"><Mail size={14} /> contact@nexora-ai.com</li>
              <li className="flex items-center gap-2"><MapPin size={14} /> Plateforme internationale</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} NEXORA AI. Tous droits réservés.</p>
          <p>Version de démonstration — fonctionnalités à venir.</p>
        </div>
      </div>
    </footer>
  );
}
