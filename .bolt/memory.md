# Project memory

## Product intent & audience

- Nexora AI: platform for browsing and acquiring AI agents; French-speaking users; purchases/real data deferred.
- Stage 6 delivered: full client space (Espace client) with dashboard, « Mes agents IA », « Mon abonnement », profile settings, dedicated navigation. Old client space page replaced cleanly.
- Library (stage 4): 11 categories (Business, Marketing, Vente, Gestion, Finance, RH, Immobilier, Éducation, Productivité, Création de contenu, IA/automatisation) in a separate data file; 9 free templates; no account required.
- Marketplace: same 11 categories, 22 fictional demo agents.

## Brand personality & voice

- Professional, elegant, modern; French copy with CTAs like « Acquérir cet agent », « Découvrir », « Télécharger », « Utiliser gratuitement ».
- Demo content clearly labeled « Démo » — never fabricate sales, reviews, testimonials, payments, or downloadable files; show explicit demo/empty states instead.
- Auth errors user-friendly and specific, never technical.

## Visual design & UX direction

- Palette: dark navy + bright blue + white, consistent across all pages (marketplace, library, auth, client space).
- Gradient photo cards, overlay text, aligned card footers, generous airy spacing, low text density in library.
- Responsive: 1–4 column grids on large screens.
- Marketplace UX (live search, category filters, sort, counter, reset) mirrored in the library.
- Client space: bandeau « Espace client » + sub-navigation (Tableau de bord, Mes agents IA, Catalogue, Mon abonnement, Mon profil, Déconnexion); each section has loading/error/empty states.
- Agent detail page is a reusable template (specialty, rating, features, benefits, price, placeholder purchase button, similar agents).

## Decisions, constraints & rationale

- Incremental workflow: never rebuild/delete existing pages/features; one stage per prompt; preserve design and colors.
- Client space routes: `/espace-client` (dashboard), `/espace-client/agents`, `/espace-client/abonnement`, `/profil`.
- No invented data: abonnement/paiements display only real data; agent statuses (Actif / En attente / Suspendu); « Ouvrir l'agent » only for active agents; evolutive structure for future NEXORA AI Factory agents.
- Profile includes name/email/password edit (existing), FR/EN language preference (LanguageContext, `updateProfileLanguage`), secure session section with logout.
- Stack: React + TypeScript + Tailwind (vite-react); `@/` alias imports; lucide-react icons; no extra UI/icon packages unless required.
- Auth via `supabase.auth` (signUp, signInWithPassword); client reads `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY`, env-injected. Protected routes: Espace client and Espace administrateur.
- Data reads prepared per-user (`auth.uid()`) for RLS isolation; no secret keys client-side.
- Bilingual prep: template names/formats stored in FR and EN for a future language toggle.
- User constraints: keep existing Supabase project (`kdcpzawiodkziojjrtyi`), no second DB, no deletions of tables/RLS/functions, no design/feature changes, don't touch Cloudflare Workers, preserve login + password recovery, never reveal secret keys.

## Open questions & assumptions

- **Supabase connection mismatch (unresolved):** deployed bundle points to an empty Bolt-hosted DB, not the user's project `kdcpzawiodkziojjrtyi`. Fix is user-side: Bolt database icon → Advanced → Change database → connect existing project (requires Bolt Pro/Teams). Client-space data won't show real values until this is done.
- Once connected, need to create tables `profiles`, `user_agents`, `subscriptions`, `payments` with RLS (offered as next step); pages are designed to display real data automatically.
- No payments yet; real review/rating system TBD; FR/EN toggle activation TBD.
- Real template downloads (Storage) and DB-backed catalog/templates not yet wired — data lives in local files.
- Admin CRUD for library/templates and NEXORA AI Factory integration deferred.