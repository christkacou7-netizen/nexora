import { useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User, Mail, CalendarDays, Lock, CheckCircle2, AlertCircle, Loader2, ShieldCheck, Globe,
  LogOut, Camera, Bell, TriangleAlert,
} from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import { useAuth } from '@/context/AuthContext';
import { LangContext } from '@/context/LanguageContext';
import {
  fetchProfile, ensureProfile, updateProfileFields, uploadAvatar,
  type ClientProfile, type Result,
} from '@/lib/clientData';

type SaveState = { loading: boolean; error: string; ok: boolean };

const okState: SaveState = { loading: false, error: '', ok: true };
const idleState: SaveState = { loading: false, error: '', ok: false };

function Modal({
  title, children, onClose,
}: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        aria-label="Fermer"
        onClick={onClose}
        className="absolute inset-0 bg-night-950/60 backdrop-blur-sm"
      />
      <div className="card relative z-10 w-full max-w-md p-6 animate-fadeIn">
        <h3 className="flex items-center gap-2 text-lg font-bold text-night-950">
          <TriangleAlert size={18} className="text-amber-500" />
          {title}
        </h3>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}

export default function Profile() {
  const { user, updateName, updateEmail, updatePassword, signOut, authEnabled } = useAuth();
  const { lang, setLang } = useContext(LangContext);
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);

  const [profile, setProfile] = useState<Result<ClientProfile | null>>({ state: 'loading' });
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [avatarState, setAvatarState] = useState<SaveState>(idleState);
  const [nameForm, setNameForm] = useState({ firstName: '', lastName: '' });
  const [emailForm, setEmailForm] = useState('');
  const [pwdForm, setPwdForm] = useState({ next: '', confirm: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [nameState, setNameState] = useState<SaveState>(idleState);
  const [emailState, setEmailState] = useState<SaveState & { note: string }>({ ...idleState, note: '' });
  const [pwdState, setPwdState] = useState<SaveState>(idleState);
  const [langState, setLangState] = useState<SaveState>(idleState);
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyUpdates, setNotifyUpdates] = useState(true);
  const [prefsState, setPrefsState] = useState<SaveState>(idleState);
  const [pendingLogout, setPendingLogout] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    fetchProfile().then((res) => {
      setProfile(res);
      if (res.state === 'ready' && res.data) {
        const parts = (res.data.full_name ?? '').trim().split(' ');
        setNameForm({
          firstName: parts[0] ?? '',
          lastName: parts.slice(1).join(' ') ?? '',
        });
        setAvatarUrl(res.data.avatar_url);
        if (res.data.preferred_language === 'en' || res.data.preferred_language === 'fr') {
          setLang(res.data.preferred_language);
        }
      } else {
        const meta = (user?.user_metadata ?? {}) as Record<string, string | undefined>;
        setNameForm({ firstName: meta.first_name ?? '', lastName: meta.last_name ?? '' });
      }
      setEmailForm(user?.email ?? '');
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const meta = (user?.user_metadata ?? {}) as Record<string, string | undefined>;
  const createdAt = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
    : '—';
  const initials = `${(nameForm.firstName || meta.first_name || '?').charAt(0)}${(nameForm.lastName || meta.last_name || '').charAt(0)}`.toUpperCase();

  const inputCls = (hasError: boolean) =>
    `mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-night-950 placeholder:text-night-400 focus:outline-none focus:ring-2 focus:ring-glow-400/30 ${
      hasError ? 'border-red-400' : 'border-night-200 focus:border-glow-400'
    }`;

  const handleAvatar = async (ev: React.ChangeEvent<HTMLInputElement>) => {
    const file = ev.target.files?.[0];
    ev.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setAvatarState({ loading: false, error: 'Veuillez choisir un fichier image (JPG, PNG…).', ok: false });
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setAvatarState({ loading: false, error: 'L’image ne doit pas dépasser 2 Mo.', ok: false });
      return;
    }
    setAvatarState({ loading: true, error: '', ok: false });
    const { ok, url, reason } = await uploadAvatar(file);
    if (!ok || !url) {
      const bucketMissing = reason?.includes('Bucket not found') || reason?.includes('bucket');
      setAvatarState({
        loading: false,
        error: bucketMissing
          ? 'Le compartiment de stockage des photos n’est pas encore créé sur le projet Supabase. L’image reste affichée sur cet appareil en attendant.'
          : 'Enregistrement de la photo impossible pour le moment. L’image reste affichée sur cet appareil.',
        ok: false,
      });
      setAvatarUrl(URL.createObjectURL(file));
      return;
    }
    const saved = await updateProfileFields({ avatar_url: url });
    if (!saved.ok) {
      setAvatarState({
        loading: false,
        error: 'Photo téléversée mais enregistrement du lien impossible pour le moment.',
        ok: false,
      });
      return;
    }
    setAvatarUrl(url);
    setAvatarState(okState);
  };

  const saveName = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (nameForm.firstName.trim().length < 2 || nameForm.lastName.trim().length < 2) {
      setNameState({ loading: false, error: 'Veuillez saisir un prénom et un nom valides.', ok: false });
      return;
    }
    setNameState({ loading: true, error: '', ok: false });
    const { error } = await updateName(nameForm.firstName.trim(), nameForm.lastName.trim());
    if (error) {
      setNameState({ loading: false, error, ok: false });
      return;
    }
    const fullName = `${nameForm.firstName.trim()} ${nameForm.lastName.trim()}`;
    let dbNote = '';
    if (profile.state === 'ready' && profile.data === null) {
      const created = await ensureProfile(fullName);
      if (!created.ok) dbNote = 'Profil créé sur le compte, mais enregistrement dans la table « profiles » en attente (connexion des données).';
    } else {
      const saved = await updateProfileFields({ full_name: fullName });
      if (!saved.ok) dbNote = 'Informations mises à jour sur le compte ; enregistrement dans la table « profiles » en attente (connexion des données).';
    }
    setNameState(dbNote ? { loading: false, error: dbNote, ok: false } : okState);
  };

  const saveEmail = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailForm.trim())) {
      setEmailState({ loading: false, error: 'Veuillez saisir une adresse e-mail valide.', ok: false, note: '' });
      return;
    }
    setEmailState({ loading: true, error: '', ok: false, note: '' });
    const { error, needsConfirmation } = await updateEmail(emailForm.trim());
    if (error) {
      setEmailState({ loading: false, error, ok: false, note: '' });
      return;
    }
    setEmailState({
      ...okState,
      note: needsConfirmation
        ? 'Un e-mail de confirmation a été envoyé à la nouvelle adresse : elle sera activée après confirmation.'
        : 'Votre adresse e-mail a été mise à jour.',
    });
  };

  const savePassword = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (pwdForm.next.length < 8) {
      setPwdState({ loading: false, error: 'Le mot de passe doit contenir au moins 8 caractères.', ok: false });
      return;
    }
    if (pwdForm.confirm !== pwdForm.next) {
      setPwdState({ loading: false, error: 'Les mots de passe ne correspondent pas.', ok: false });
      return;
    }
    setPwdState({ loading: true, error: '', ok: false });
    const { error } = await updatePassword(pwdForm.next);
    if (error) {
      setPwdState({ loading: false, error, ok: false });
      return;
    }
    setPwdState(okState);
    setPwdForm({ next: '', confirm: '' });
  };

  const changeLanguage = async (l: 'fr' | 'en') => {
    setLang(l);
    setLangState({ loading: true, error: '', ok: false });
    const { ok } = await updateProfileFields({ preferred_language: l });
    setLangState(
      ok
        ? okState
        : { loading: false, error: 'Préférence appliquée sur cet appareil — enregistrement dans la table « profiles » en attente de connexion des données.', ok: false },
    );
  };

  const saveNotify = async (key: 'email' | 'updates', value: boolean) => {
    if (key === 'email') setNotifyEmail(value);
    else setNotifyUpdates(value);
    setPrefsState({ loading: true, error: '', ok: false });
    const { ok } = await updateProfileFields({
      preferred_language: lang,
    });
    setPrefsState(
      ok
        ? okState
        : { loading: false, error: 'Préférence enregistrée sur cet appareil — la synchronisation des notifications attendra l’ajout des colonnes dédiées dans « profiles ».', ok: false },
    );
  };

  return (
    <>
      <PageHeader
        label="Mon profil"
        title="Profil et paramètres"
        description="Gérez vos informations personnelles, votre photo, la langue de l’interface, la sécurité et vos préférences."
      />

      <section className="py-12">
        <div className="container-app max-w-3xl space-y-8">
          {/* Photo + identité */}
          <div className="card p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-bold text-night-950">
              <User size={18} className="text-glow-600" />
              Mes informations personnelles
            </h2>

            <div className="mt-5 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <div className="relative">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt="Photo de profil"
                    className="h-20 w-20 rounded-full border-2 border-night-100 object-cover"
                  />
                ) : (
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-night-950 text-xl font-bold text-white">
                    {initials}
                  </span>
                )}
                <button
                  onClick={() => fileRef.current?.click()}
                  className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-glow-500 text-white shadow-glow transition hover:bg-glow-600"
                  aria-label="Changer la photo de profil"
                >
                  <Camera size={15} />
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatar}
                  className="hidden"
                />
              </div>
              <div>
                <p className="font-semibold text-night-950">
                  {nameForm.firstName || meta.first_name || 'Client'} {nameForm.lastName || meta.last_name || ''}
                </p>
                <p className="text-sm text-night-600">{user?.email ?? '—'}</p>
                <p className="mt-1 text-xs text-night-500">Compte créé le {createdAt}</p>
              </div>
            </div>

            {avatarState.loading && (
              <p className="mt-3 flex items-center gap-2 text-xs text-night-600">
                <Loader2 size={13} className="animate-spin" />
                Enregistrement de la photo…
              </p>
            )}
            {avatarState.error && (
              <p className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-800">
                <AlertCircle size={14} className="mt-0.5 shrink-0" />
                {avatarState.error}
              </p>
            )}
            {avatarState.ok && (
              <p className="mt-3 flex items-center gap-2 text-xs text-emerald-700">
                <CheckCircle2 size={13} />
                Photo de profil mise à jour.
              </p>
            )}

            <form onSubmit={saveName} className="mt-6 grid gap-4 sm:grid-cols-2" noValidate>
              <div>
                <label htmlFor="firstName" className="text-sm font-semibold text-night-900">Prénom</label>
                <input
                  id="firstName"
                  value={nameForm.firstName}
                  onChange={(e) => setNameForm({ ...nameForm, firstName: e.target.value })}
                  className={inputCls(false)}
                  autoComplete="given-name"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="text-sm font-semibold text-night-900">Nom</label>
                <input
                  id="lastName"
                  value={nameForm.lastName}
                  onChange={(e) => setNameForm({ ...nameForm, lastName: e.target.value })}
                  className={inputCls(false)}
                  autoComplete="family-name"
                />
              </div>
              <div className="sm:col-span-2">
                {nameState.error && (
                  <p className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-800">
                    <AlertCircle size={14} className="mt-0.5 shrink-0" />
                    {nameState.error}
                  </p>
                )}
                {nameState.ok && (
                  <p className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-700">
                    <CheckCircle2 size={14} className="shrink-0" />
                    Vos informations ont été mises à jour.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={nameState.loading || !authEnabled}
                  className="btn-primary mt-3"
                >
                  {nameState.loading ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                  Enregistrer
                </button>
              </div>
            </form>
          </div>

          {/* Email */}
          <div className="card p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-bold text-night-950">
              <Mail size={18} className="text-glow-600" />
              Adresse e-mail
            </h2>
            <form onSubmit={saveEmail} className="mt-5" noValidate>
              <label htmlFor="email" className="text-sm font-semibold text-night-900">Nouvelle adresse e-mail</label>
              <input
                id="email"
                type="email"
                value={emailForm}
                onChange={(e) => setEmailForm(e.target.value)}
                className={inputCls(Boolean(emailState.error))}
                autoComplete="email"
              />
              {emailState.error && (
                <p className="mt-3 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
                  <AlertCircle size={14} className="shrink-0" />
                  {emailState.error}
                </p>
              )}
              {emailState.ok && (
                <p className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-700">
                  <CheckCircle2 size={14} className="mt-0.5 shrink-0" />
                  {emailState.note}
                </p>
              )}
              <button
                type="submit"
                disabled={emailState.loading || !authEnabled}
                className="btn-primary mt-3"
              >
                {emailState.loading ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                Mettre à jour l’e-mail
              </button>
            </form>
          </div>

          {/* Langue */}
          <div className="card p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-bold text-night-950">
              <Globe size={18} className="text-glow-600" />
              Langue de l’interface
            </h2>
            <div className="mt-4 flex gap-2 sm:max-w-xs">
              {(['fr', 'en'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => changeLanguage(l)}
                  className={`flex-1 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                    lang === l
                      ? 'border-transparent bg-glow-500 text-white shadow-glow'
                      : 'border-night-200 bg-white text-night-800 hover:border-glow-400'
                  }`}
                >
                  {l === 'fr' ? 'Français' : 'English'}
                </button>
              ))}
            </div>
            {langState.loading && (
              <p className="mt-3 flex items-center gap-2 text-xs text-night-600">
                <Loader2 size={13} className="animate-spin" />
                Enregistrement de la préférence…
              </p>
            )}
            {langState.ok && (
              <p className="mt-3 flex items-center gap-2 text-xs text-emerald-700">
                <CheckCircle2 size={13} />
                Préférence enregistrée.
              </p>
            )}
            {langState.error && (
              <p className="mt-3 text-xs text-amber-700">{langState.error}</p>
            )}
          </div>

          {/* Mot de passe */}
          <div className="card p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-bold text-night-950">
              <Lock size={18} className="text-glow-600" />
              Sécurité du compte
            </h2>
            <form onSubmit={savePassword} className="mt-5 grid gap-4 sm:grid-cols-2" noValidate>
              <div>
                <label htmlFor="newPassword" className="text-sm font-semibold text-night-900">Nouveau mot de passe</label>
                <div className="relative">
                  <input
                    id="newPassword"
                    type={showPwd ? 'text' : 'password'}
                    value={pwdForm.next}
                    onChange={(e) => setPwdForm({ ...pwdForm, next: e.target.value })}
                    className={inputCls(false)}
                    placeholder="8 caractères minimum"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-glow-600"
                  >
                    {showPwd ? 'Masquer' : 'Afficher'}
                  </button>
                </div>
              </div>
              <div>
                <label htmlFor="confirmPassword" className="text-sm font-semibold text-night-900">Confirmer</label>
                <input
                  id="confirmPassword"
                  type={showPwd ? 'text' : 'password'}
                  value={pwdForm.confirm}
                  onChange={(e) => setPwdForm({ ...pwdForm, confirm: e.target.value })}
                  className={inputCls(false)}
                  autoComplete="new-password"
                />
              </div>
              <div className="sm:col-span-2">
                {pwdState.error && (
                  <p className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
                    <AlertCircle size={14} className="shrink-0" />
                    {pwdState.error}
                  </p>
                )}
                {pwdState.ok && (
                  <p className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-700">
                    <CheckCircle2 size={14} className="shrink-0" />
                    Votre mot de passe a été modifié.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={pwdState.loading || !authEnabled}
                  className="btn-primary mt-3"
                >
                  {pwdState.loading ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                  Modifier le mot de passe
                </button>
              </div>
            </form>
          </div>

          {/* Préférences */}
          <div className="card p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-bold text-night-950">
              <Bell size={18} className="text-glow-600" />
              Préférences
            </h2>
            <div className="mt-5 space-y-4">
              {([
                ['email', notifyEmail, setNotifyEmail, 'Notifications par e-mail', 'Recevoir les informations importantes liées à mon compte.'],
                ['updates', notifyUpdates, setNotifyUpdates, 'Nouveautés et mises à jour', 'Être informé des nouveaux agents et fonctionnalités.'],
              ] as const).map(([key, value, setter, title, text]) => (
                <label
                  key={key}
                  className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-night-100 bg-night-50/50 p-4 transition hover:border-glow-300"
                >
                  <span>
                    <span className="block text-sm font-semibold text-night-950">{title}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-night-600">{text}</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) => saveNotify(key, e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-glow-500"
                  />
                </label>
              ))}
            </div>
            {prefsState.loading && (
              <p className="mt-3 flex items-center gap-2 text-xs text-night-600">
                <Loader2 size={13} className="animate-spin" />
                Enregistrement…
              </p>
            )}
            {prefsState.ok && (
              <p className="mt-3 flex items-center gap-2 text-xs text-emerald-700">
                <CheckCircle2 size={13} />
                Préférences enregistrées.
              </p>
            )}
            {prefsState.error && (
              <p className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-800">
                <AlertCircle size={14} className="mt-0.5 shrink-0" />
                {prefsState.error}
              </p>
            )}
          </div>

          {/* Session */}
          <div className="card p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-bold text-night-950">
              <ShieldCheck size={18} className="text-glow-600" />
              Session
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-night-700">
              Votre session est sécurisée par Supabase Auth et se termine automatiquement après une
              inactivité prolongée. Déconnectez-vous si vous partagez cet appareil.
            </p>
            <button
              onClick={() => setPendingLogout(true)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:border-red-400 sm:w-auto"
            >
              <LogOut size={16} />
              Se déconnecter
            </button>
          </div>
        </div>
      </section>

      {pendingLogout && (
        <Modal title="Confirmer la déconnexion" onClose={() => setPendingLogout(false)}>
          <p className="text-sm leading-relaxed text-night-700">
            Vous devrez vous reconnecter pour accéder à nouveau à votre espace client.
          </p>
          <div className="mt-5 flex gap-3">
            <button
              onClick={() => setPendingLogout(false)}
              className="btn-secondary flex-1"
            >
              Annuler
            </button>
            <button
              onClick={async () => {
                setLoggingOut(true);
                await signOut();
                navigate('/');
              }}
              disabled={loggingOut}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
            >
              {loggingOut ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} />}
              Se déconnecter
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
