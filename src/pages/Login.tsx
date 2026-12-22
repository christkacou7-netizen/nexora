import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react';
import AuthLayout from '@/components/layout/AuthLayout';
import { useAuth } from '@/context/AuthContext';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const { signIn, authEnabled } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setServerError('');
    const e: Record<string, string> = {};
    if (!emailRe.test(form.email)) e.email = 'Veuillez saisir une adresse e-mail valide.';
    if (!form.password) e.password = 'Veuillez saisir votre mot de passe.';
    setErrors(e);
    if (Object.keys(e).length > 0 || !authEnabled) return;

    setLoading(true);
    const { error } = await signIn(form.email.trim(), form.password);
    setLoading(false);
    if (error) {
      setServerError(error);
      return;
    }
    navigate('/espace-client');
  };

  const inputCls = (field: string) =>
    `w-full rounded-xl border bg-white/5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-glow-400/30 ${
      errors[field] ? 'border-red-400/70' : 'border-white/15 focus:border-glow-400'
    }`;

  return (
    <AuthLayout
      title="Connexion"
      subtitle="Accédez à votre espace NEXORA AI."
      footer={
        <>
          Pas encore de compte ?{' '}
          <Link to="/signup" className="font-semibold text-glow-300 hover:underline">Créer un compte</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-white/80">Adresse e-mail</label>
          <div className="relative mt-1.5">
            <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`${inputCls('email')} pl-10`}
              placeholder="vous@exemple.com"
              autoComplete="email"
            />
          </div>
          {errors.email && <p className="mt-1.5 text-xs text-red-300">{errors.email}</p>}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-medium text-white/80">Mot de passe</label>
            <Link to="/reset-password" className="text-xs font-medium text-glow-300 hover:underline">
              Mot de passe oublié ?
            </Link>
          </div>
          <div className="relative mt-1.5">
            <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              id="password"
              type={showPwd ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className={`${inputCls('password')} pl-10 pr-10`}
              placeholder="••••••••"
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPwd(!showPwd)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
              aria-label={showPwd ? 'Masquer' : 'Afficher'}
            >
              {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && <p className="mt-1.5 text-xs text-red-300">{errors.password}</p>}
        </div>

        {serverError && (
          <p className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-2.5 text-xs text-red-200">
            <AlertCircle size={15} className="mt-0.5 shrink-0" />
            {serverError}
          </p>
        )}

        <button type="submit" disabled={loading || !authEnabled} className="btn-primary w-full !bg-glow-500">
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Lock size={16} />}
          {loading ? 'Connexion…' : 'Se connecter'}
        </button>
      </form>
    </AuthLayout>
  );
}
