import type { ReactNode } from 'react';

interface Props {
  label: string;
  title: string;
  description?: string;
  children?: ReactNode;
  dark?: boolean;
}

export default function PageHeader({ label, title, description, children, dark }: Props) {
  return (
    <section
      className={`relative overflow-hidden ${dark ? 'bg-night-950 text-white' : 'bg-gradient-to-b from-night-50 to-white'}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 ${dark ? 'opacity-20' : 'opacity-40'}`}
        style={{
          background:
            'radial-gradient(600px 200px at 50% 0%, rgba(43,138,240,0.25), transparent 70%)',
        }}
      />
      <div className="container-app relative py-16 sm:py-20">
        <div className="max-w-3xl animate-fadeIn">
          <p className={`section-label ${dark ? '!text-glow-300' : ''}`}>{label}</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
          {description && (
            <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? 'text-white/70' : 'text-night-700'}`}>
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
