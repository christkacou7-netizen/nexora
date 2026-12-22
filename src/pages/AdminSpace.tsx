import { Link } from 'react-router-dom';
import { Users, Bot, BarChart3, ShieldAlert, Lock } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';

const sections = [
  { icon: Users, title: 'Utilisateurs', text: 'Voir, rechercher et gérer les comptes de la plateforme.', soon: true },
  { icon: Bot, title: 'Gestion des agents', text: 'Valider, publier ou retirer les agents du catalogue.', soon: true },
  { icon: BarChart3, title: 'Statistiques globales', text: 'Indicateurs clés : inscriptions, ventes, agents actifs.', soon: true },
  { icon: ShieldAlert, title: 'Modération & sécurité', text: 'Signalements, contrôles et protection de la plateforme.', soon: true },
];

export default function AdminSpace() {
  return (
    <>
      <PageHeader
        label="Espace administrateur"
        title="Console d'administration"
        description="La console centralisée pour piloter la plateforme NEXORA AI. Elle prendra forme avec l'activation des comptes utilisateurs."
        dark
      />

      <section className="py-12">
        <div className="container-app">
          <div className="flex items-center gap-2">
            <Lock size={16} className="text-amber-600" />
            <p className="text-sm text-night-600">
              Aperçu de la console — l'accès réel sera réservé aux comptes administrateurs, avec authentification sécurisée.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {sections.map((s, i) => (
              <div key={i} className="card relative p-6">
                <span className="badge-coming absolute right-5 top-5">À venir</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-night-50 text-glow-600">
                  <s.icon size={20} />
                </span>
                <h3 className="mt-4 font-semibold text-night-950">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-night-700">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
