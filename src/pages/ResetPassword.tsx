import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import AuthLayout from '@/components/layout/AuthLayout';
import { useAuth } from '@/context/AuthContext';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ResetPassword() {
  const { resetPassword, authEnabled } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [serverError, setServerError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setServerError('');
    if (!emailRe.test(email)) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    setError('');
    if (!authEnabled) return;
    setLoading(true);
    const { error: err } = await resetPassword(email.trim());
    setLoading(false);
    if (err) {
      setServerError(err);
      return;
    }
    setSent(true);
  };

  return (
    <AuthLayout
      title="Mot de passe oublié"
      subtitle="Recevez un lien pour réinitialiser votre mot de passe."
      footer={
        <>
          Retour à la{' '}
          <Link to="/login" className="font-semibold text-glow-300 hover:underline">connexion</Link>
        </>
      }
    >
      {sent ? (
        <div className="flex flex-col items-center py-4 text-center">
          <CheckCircle2 size={44} className="text-emerald-400" />
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Si un compte existe avec cette adresse, un e-mail de réinitialisation vient d’être envoyé.
            Pensez à vérifier vos courriers indésirables.
          </p>
          <Link to="/login" className="btn-primary mt-6 w-full">Retour à la connexion</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="email" className="text-sm font-medium text-white/80">Adresse e-mail</label>
            <div className="relative mt-1.5">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full rounded-xl border bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-glow-400/30 ${
                  error ? 'border-red-400/70' : 'border-white/15 focus:border-glow-400'
                }`}
                placeholder="vous@exemple.com"
                autoComplete="email"
              />
            </div>
            {error && <p className="mt-1.5 text-xs text-red-300">{error}</p>}
          </div>

          {serverError && (
            <p className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-2.5 text-xs text-red-200">
              <AlertCircle size={15} className="mt-0.5 shrink-0" />
              {serverError}
            </p>
          )}

          <button type="submit" disabled={loading || !authEnabled} className="btn-primary w-full !bg-glow-500">
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Mail size={16} />}
            {loading ? 'Envoi…' : 'Envoyer le lien'}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
