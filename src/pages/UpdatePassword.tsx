import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, CheckCircle2, AlertCircle, Loader2, LinkIcon } from 'lucide-react';
import AuthLayout from '@/components/layout/AuthLayout';
import { useAuth } from '@/context/AuthContext';

type Phase = 'checking' | 'form' | 'invalid';

export default function UpdatePassword() {
  const { updatePassword, signOut, status, session } = useAuth();
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>('checking');
  const [form, setForm] = useState({ password: '', confirm: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [updated, setUpdated] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // The recovery link carries a one-time token that the SDK exchanges for a
    // session. Allow a short grace period before declaring the link invalid.
    const hasRecoveryToken =
      window.location.hash.includes('type=recovery') ||
      window.location.search.includes('type=recovery') ||
      window.location.search.includes('code=');

    if (status === 'authenticated' && session) {
      setPhase('form');
      return;
    }
    if (status === 'unauthenticated' && !hasRecoveryToken) {
      setPhase('invalid');
    }
    // With a token present, keep waiting while status flips to authenticated.
  }, [status, session]);

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setServerError('');
    const e: Record<string, string> = {};
    if (form.password.length < 8) e.password = 'Le mot de passe doit contenir au moins 8 caractères.';
    if (form.confirm !== form.password) e.confirm = 'Les mots de passe ne correspondent pas.';
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setLoading(true);
    const { error } = await updatePassword(form.password);
    setLoading(false);
    if (error) {
      setServerError(error);
      return;
    }
    // End the recovery session so the user signs back in with the new password;
    // this also prevents a stale recovery token from lingering in the URL.
    window.history.replaceState(null, '', window.location.pathname);
    await signOut();
    setUpdated(true);
  };

  if (phase === 'checking') {
    return (
      <AuthLayout title="Réinitialisation" subtitle="Vérification du lien en cours…">
        <div className="flex flex-col items-center py-8">
          <Loader2 size={32} className="animate-spin text-glow-400" />
        </div>
      </AuthLayout>
    );
  }

  if (phase === 'invalid') {
    return (
      <AuthLayout
        title="Lien invalide"
        subtitle="Ce lien de réinitialisation n’est plus valable."
        footer={<Link to="/reset-password" className="font-semibold text-glow-300 hover:underline">Demander un nouveau lien</Link>}
      >
        <div className="flex flex-col items-center py-6 text-center">
          <LinkIcon size={44} className="text-amber-300" />
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Le lien a peut-être expiré ou a déjà été utilisé. Demandez un nouveau lien de
            réinitialisation pour définir un nouveau mot de passe.
          </p>
          <Link to="/reset-password" className="btn-primary mt-6 w-full">Demander un nouveau lien</Link>
        </div>
      </AuthLayout>
    );
  }

  if (updated) {
    return (
      <AuthLayout
        title="Mot de passe modifié"
        subtitle="Votre nouveau mot de passe est actif."
        footer={<Link to="/login" className="font-semibold text-glow-300 hover:underline">Se connecter</Link>}
      >
        <div className="flex flex-col items-center py-6 text-center">
          <CheckCircle2 size={44} className="text-emerald-400" />
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Vous pouvez dès à présent vous connecter avec votre nouveau mot de passe.
          </p>
          <button onClick={() => navigate('/login')} className="btn-primary mt-6 w-full">
            Se connecter
          </button>
        </div>
      </AuthLayout>
    );
  }

  const inputCls = (field: string) =>
    `w-full rounded-xl border bg-white/5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-glow-400/30 ${
      errors[field] ? 'border-red-400/70' : 'border-white/15 focus:border-glow-400'
    }`;

  return (
    <AuthLayout
      title="Nouveau mot de passe"
      subtitle="Choisissez un nouveau mot de passe pour votre compte."
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="password" className="text-sm font-medium text-white/80">Nouveau mot de passe</label>
          <div className="relative mt-1.5">
            <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              id="password"
              type={showPwd ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className={`${inputCls('password')} pl-10 pr-10`}
              placeholder="8 caractères minimum"
              autoComplete="new-password"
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

        <div>
          <label htmlFor="confirm" className="text-sm font-medium text-white/80">Confirmer le nouveau mot de passe</label>
          <input
            id="confirm"
            type={showPwd ? 'text' : 'password'}
            value={form.confirm}
            onChange={(e) => setForm({ ...form, confirm: e.target.value })}
            className={inputCls('confirm')}
            placeholder="Répétez le mot de passe"
            autoComplete="new-password"
          />
          {errors.confirm && <p className="mt-1.5 text-xs text-red-300">{errors.confirm}</p>}
        </div>

        {serverError && (
          <p className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-2.5 text-xs text-red-200">
            <AlertCircle size={15} className="mt-0.5 shrink-0" />
            {serverError}
          </p>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full !bg-glow-500">
          {loading ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
          {loading ? 'Enregistrement…' : 'Définir le nouveau mot de passe'}
        </button>
      </form>
    </AuthLayout>
  );
}
