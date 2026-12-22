import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import AuthLayout from '@/components/layout/AuthLayout';
import { useAuth } from '@/context/AuthContext';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Signup() {
  const { signUp, authEnabled } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirm: '',
    terms: false,
    privacy: false,
  });
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.firstName.trim().length < 2) e.firstName = 'Veuillez saisir votre prénom.';
    if (form.lastName.trim().length < 2) e.lastName = 'Veuillez saisir votre nom.';
    if (!emailRe.test(form.email)) e.email = 'Veuillez saisir une adresse e-mail valide.';
    if (form.password.length < 8) e.password = 'Le mot de passe doit contenir au moins 8 caractères.';
    if (form.confirm !== form.password) e.confirm = 'Les mots de passe ne correspondent pas.';
    if (!form.terms) e.terms = 'Veuillez accepter les conditions d’utilisation.';
    if (!form.privacy) e.privacy = 'Veuillez accepter la politique de confidentialité.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setServerError('');
    if (!validate() || !authEnabled) return;
    setLoading(true);
    const { error, needsConfirmation } = await signUp(
      form.email.trim(),
      form.password,
      form.firstName.trim(),
      form.lastName.trim()
    );
    setLoading(false);
    if (error) {
      setServerError(error);
      return;
    }
    if (needsConfirmation) {
      setSuccess(true);
    } else {
      navigate('/espace-client');
    }
  };

  if (success) {
    return (
      <AuthLayout
        title="Compte créé"
        subtitle="Un e-mail de confirmation vous a été envoyé."
        footer={<Link to="/login" className="font-semibold text-glow-300 hover:underline">Se connecter</Link>}
      >
        <div className="flex flex-col items-center py-6 text-center">
          <CheckCircle2 size={44} className="text-emerald-400" />
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Vérifiez votre boîte mail et confirmez votre adresse pour activer votre compte.
          </p>
          <Link to="/login" className="btn-primary mt-6 w-full">Se connecter</Link>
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
      title="Créer un compte"
      subtitle="Préparez votre accès à la future plateforme."
      footer={
        <>
          Déjà inscrit ?{' '}
          <Link to="/login" className="font-semibold text-glow-300 hover:underline">Se connecter</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="firstName" className="text-sm font-medium text-white/80">Prénom</label>
            <div className="relative mt-1.5">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                id="firstName"
                type="text"
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                className={`${inputCls('firstName')} pl-10`}
                placeholder="Prénom"
                autoComplete="given-name"
              />
            </div>
            {errors.firstName && <p className="mt-1.5 text-xs text-red-300">{errors.firstName}</p>}
          </div>
          <div>
            <label htmlFor="lastName" className="text-sm font-medium text-white/80">Nom</label>
            <input
              id="lastName"
              type="text"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              className={`${inputCls('lastName')} mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm`}
              placeholder="Nom"
              autoComplete="family-name"
            />
            {errors.lastName && <p className="mt-1.5 text-xs text-red-300">{errors.lastName}</p>}
          </div>
        </div>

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
          <label htmlFor="password" className="text-sm font-medium text-white/80">Mot de passe</label>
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
          <label htmlFor="confirm" className="text-sm font-medium text-white/80">Confirmer le mot de passe</label>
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

        <div className="space-y-2.5">
          <div>
            <label className="flex items-start gap-2.5 text-xs leading-relaxed text-white/70">
              <input
                type="checkbox"
                checked={form.terms}
                onChange={(e) => setForm({ ...form, terms: e.target.checked })}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-white/5 accent-glow-500"
              />
              J’accepte les conditions d’utilisation de NEXORA AI.
            </label>
            {errors.terms && <p className="mt-1.5 text-xs text-red-300">{errors.terms}</p>}
          </div>
          <div>
            <label className="flex items-start gap-2.5 text-xs leading-relaxed text-white/70">
              <input
                type="checkbox"
                checked={form.privacy}
                onChange={(e) => setForm({ ...form, privacy: e.target.checked })}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-white/5 accent-glow-500"
              />
              J’accepte la politique de confidentialité de NEXORA AI.
            </label>
            {errors.privacy && <p className="mt-1.5 text-xs text-red-300">{errors.privacy}</p>}
          </div>
        </div>

        {serverError && (
          <p className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-2.5 text-xs text-red-200">
            <AlertCircle size={15} className="mt-0.5 shrink-0" />
            {serverError}
          </p>
        )}

        <button type="submit" disabled={loading || !authEnabled} className="btn-primary w-full !bg-glow-500">
          {loading ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
          {loading ? 'Création en cours…' : 'Créer mon compte'}
        </button>
      </form>
    </AuthLayout>
  );
}
