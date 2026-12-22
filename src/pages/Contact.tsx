import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <PageHeader
        label="Contact"
        title="Parlons de votre projet"
        description="Une question, une suggestion, un partenariat ? L'équipe NEXORA AI vous répondra dès que possible."
      />

      <section className="py-14">
        <div className="container-app grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            <div className="card flex items-start gap-4 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-night-50 text-glow-600">
                <Mail size={20} />
              </span>
              <div>
                <h3 className="font-semibold text-night-950">Email</h3>
                <p className="mt-1 text-sm text-night-700">contact@nexora-ai.com</p>
              </div>
            </div>
            <div className="card flex items-start gap-4 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-night-50 text-glow-600">
                <MapPin size={20} />
              </span>
              <div>
                <h3 className="font-semibold text-night-950">Localisation</h3>
                <p className="mt-1 text-sm text-night-700">Plateforme internationale — 100 % en ligne</p>
              </div>
            </div>
            <div className="rounded-2xl bg-night-950 p-6 text-white">
              <h3 className="font-semibold">Support réactif</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Le support complet sera activé au lancement. En attendant, écrivez-nous :
                nous lirons chaque message avec attention.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            {sent ? (
              <div className="card flex h-full flex-col items-center justify-center p-10 text-center animate-fadeIn">
                <CheckCircle2 size={48} className="text-emerald-500" />
                <h2 className="mt-4 text-xl font-bold text-night-950">Message envoyé</h2>
                <p className="mt-2 max-w-sm text-sm text-night-700">
                  Merci pour votre message. Nous revenons vers vous dès que possible.
                  (Démonstration — aucun envoi réel n'a été effectué.)
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="btn-secondary mt-6"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card space-y-5 p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="text-sm font-semibold text-night-900">Nom</label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-night-200 px-4 py-2.5 text-sm focus:border-glow-400 focus:outline-none focus:ring-2 focus:ring-glow-400/30"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-semibold text-night-900">Email</label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-night-200 px-4 py-2.5 text-sm focus:border-glow-400 focus:outline-none focus:ring-2 focus:ring-glow-400/30"
                      placeholder="vous@exemple.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="text-sm font-semibold text-night-900">Sujet</label>
                  <input
                    id="subject"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-night-200 px-4 py-2.5 text-sm focus:border-glow-400 focus:outline-none focus:ring-2 focus:ring-glow-400/30"
                    placeholder="Objet de votre message"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-semibold text-night-900">Message</label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="mt-1.5 w-full resize-none rounded-xl border border-night-200 px-4 py-2.5 text-sm focus:border-glow-400 focus:outline-none focus:ring-2 focus:ring-glow-400/30"
                    placeholder="Votre message…"
                  />
                </div>
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  <Send size={16} />
                  Envoyer le message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
