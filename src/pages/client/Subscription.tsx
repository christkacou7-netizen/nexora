import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard, CalendarDays, Receipt, Loader2, AlertCircle, Info, ArrowRight,
} from 'lucide-react';
import {
  fetchSubscription, fetchPayments,
  type ClientSubscription, type ClientPayment, type Result,
} from '@/lib/clientData';

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

export default function Subscription() {
  const [subscription, setSubscription] = useState<Result<ClientSubscription>>({ state: 'loading' });
  const [payments, setPayments] = useState<Result<ClientPayment[]>>({ state: 'loading' });

  useEffect(() => {
    fetchSubscription().then(setSubscription);
    fetchPayments().then(setPayments);
  }, []);

  if (subscription.state === 'loading' || payments.state === 'loading') {
    return (
      <div className="py-20 text-center">
        <Loader2 size={30} className="mx-auto animate-spin text-glow-500" />
        <p className="mt-4 text-sm text-night-600">Chargement de votre abonnement…</p>
      </div>
    );
  }

  const sub = subscription.state === 'ready' ? subscription.data : null;
  const paymentList = payments.state === 'ready' ? (payments.data ?? []) : null;

  return (
    <div className="space-y-8">
      <div>
        <p className="section-label">Mon abonnement</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-night-950">Votre offre</h1>
      </div>

      {/* Current plan */}
      <div className="card p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-night-50 text-glow-600">
            <CreditCard size={20} />
          </span>
          <div className="flex-1">
            <h2 className="font-bold text-night-950">Offre actuelle</h2>
            {sub ? (
              <div className="mt-3 grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-night-500">Formule</p>
                  <p className="mt-1 font-semibold text-night-900">{sub.plan_name}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-night-500">Statut</p>
                  <p className="mt-1 font-semibold capitalize text-night-900">{sub.status}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-night-500">Prochaine échéance</p>
                  <p className="mt-1 font-semibold text-night-900">
                    {sub.renews_at ? fmtDate(sub.renews_at) : '—'}
                  </p>
                </div>
                {sub.started_at && (
                  <div className="sm:col-span-3 flex items-center gap-2 text-xs text-night-600">
                    <CalendarDays size={13} />
                    Début de l’abonnement : {fmtDate(sub.started_at)}
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-3">
                <p className="text-sm font-semibold text-night-900">Aucun abonnement actif</p>
                <p className="mt-1 text-sm leading-relaxed text-night-600">
                  Vous n’avez pas d’offre en cours. Les acquisitions d’agents et les abonnements
                  seront activés avec le système de paiements — aucune donnée fictive n’est affichée ici.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Management placeholder */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <p className="flex items-start gap-2 text-sm leading-relaxed text-amber-800">
          <Info size={16} className="mt-0.5 shrink-0" />
          Le renouvellement et la gestion de l’abonnement seront disponibles avec l’activation
          des paiements. Cette page affichera alors votre offre réelle, son échéance et vos
          options de gestion.
        </p>
      </div>

      {/* Payment history */}
      <div className="card p-6 sm:p-8">
        <h2 className="flex items-center gap-2 font-bold text-night-950">
          <Receipt size={18} className="text-glow-600" />
          Historique des paiements
        </h2>
        {paymentList === null ? (
          <p className="mt-3 flex items-start gap-2 text-sm text-night-600">
            <AlertCircle size={15} className="mt-0.5 shrink-0 text-amber-500" />
            Données indisponibles pour le moment — l’historique s’affichera dès la connexion des données de compte.
          </p>
        ) : paymentList.length === 0 ? (
          <p className="mt-3 text-sm text-night-600">
            Aucun paiement enregistré pour le moment.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-night-100">
            {paymentList.map((p) => (
              <li key={p.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-medium text-night-900">{p.description ?? 'Paiement'}</p>
                  <p className="text-xs text-night-600">{fmtDate(p.paid_at)}</p>
                </div>
                <p className="font-bold text-night-950">
                  {p.amount.toFixed(2)} {p.currency === 'EUR' ? '€' : p.currency}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Catalogue CTA */}
      <div className="rounded-2xl bg-night-50 p-8 text-center">
        <h2 className="text-lg font-bold text-night-950">Explorer en attendant</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-night-700">
          Repérez les agents qui vous intéresseront dès l’ouverture des acquisitions.
        </p>
        <Link to="/marketplace" className="btn-primary mt-5">
          Voir le catalogue
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
