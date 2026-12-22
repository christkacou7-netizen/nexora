import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Globe, Zap, LogIn, UserPlus, LogOut, LayoutDashboard, Loader2, UserCircle2 } from 'lucide-react';
import { useT } from '@/context/LanguageContext';
import { LangContext } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';

const links = [
  { to: '/', key: 'nav.home' },
  { to: '/marketplace', key: 'nav.marketplace' },
  { to: '/library', key: 'nav.library' },
  { to: '/about', key: 'nav.about' },
  { to: '/contact', key: 'nav.contact' },
] as const;

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  return (
    <div className="flex items-center gap-1 rounded-full border border-white/20 bg-white/5 p-1" role="group" aria-label="Langue / Language">
      <Globe className="h-3.5 w-3.5 text-white/60 ml-1.5" />
      {(['fr', 'en'] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`rounded-full px-2 py-0.5 text-xs font-semibold uppercase transition ${
            lang === l ? 'bg-glow-500 text-white' : 'text-white/60 hover:text-white'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const t = useT();
  const { status, signOut } = useAuth();
  const navigate = useNavigate();
  const signedIn = status === 'authenticated';

  const handleSignOut = async () => {
    setLoggingOut(true);
    await signOut();
    setLoggingOut(false);
    setOpen(false);
    navigate('/');
  };

  const accountLinks = (
    <>
      <Link to="/profil" className="btn-ghost" title="Mon profil">
        <UserCircle2 size={18} />
        Profil
      </Link>
      <Link to="/espace-client" onClick={() => setOpen(false)} className="btn-ghost">
        <LayoutDashboard size={16} />
        Espace client
      </Link>
      <button
        onClick={handleSignOut}
        disabled={loggingOut}
        className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-2 text-sm font-semibold text-white transition hover:border-red-300 hover:text-red-200 active:scale-95 disabled:opacity-60"
      >
        {loggingOut ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} />}
        Déconnexion
      </button>
    </>
  );

  const guestLinks = (
    <>
      <Link to="/login" className="btn-ghost">
        <LogIn size={16} />
        {t('nav.login')}
      </Link>
      <Link to="/signup" className="inline-flex items-center gap-2 rounded-lg bg-glow-500 px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-glow-600 active:scale-95">
        <UserPlus size={16} />
        {t('nav.signup')}
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 bg-night-950/95 backdrop-blur supports-[backdrop-filter]:bg-night-950/80 border-b border-white/10">
      <div className="container-app">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 text-white" onClick={() => setOpen(false)}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-glow-500 shadow-glow">
              <Zap className="h-4.5 w-4.5 text-white" size={18} />
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              NEXORA<span className="text-glow-400"> AI</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.key}
                to={l.to}
                className="rounded-lg px-3 py-2 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                {t(l.key)}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <LangSwitch />
            {signedIn ? accountLinks : guestLinks}
          </div>

          <button
            className="lg:hidden rounded-lg p-2 text-white hover:bg-white/10"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/10 bg-night-950 px-4 pb-4 pt-2 animate-fadeIn">
          <nav className="flex flex-col">
            {links.map((l) => (
              <Link
                key={l.key}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                {t(l.key)}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
            <div className="flex items-center justify-between">
              <LangSwitch />
              {signedIn ? (
              <>
                <Link to="/profil" onClick={() => setOpen(false)} className="btn-ghost border border-white/20">
                  <UserCircle2 size={16} />
                  Profil
                </Link>
                <Link to="/espace-client" onClick={() => setOpen(false)} className="btn-ghost border border-white/20">
                  <LayoutDashboard size={16} />
                  Espace client
                </Link>
              </>
            ) : (
                <Link to="/login" onClick={() => setOpen(false)} className="btn-ghost border border-white/20">
                  <LogIn size={16} />
                  {t('nav.login')}
                </Link>
              )}
            </div>
            {signedIn ? (
              <button
                onClick={handleSignOut}
                disabled={loggingOut}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-red-300 hover:text-red-200 disabled:opacity-60"
              >
                {loggingOut ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} />}
                Déconnexion
              </button>
            ) : (
              <Link to="/signup" onClick={() => setOpen(false)} className="btn-primary w-full">
                <UserPlus size={16} />
                {t('nav.signup')}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
