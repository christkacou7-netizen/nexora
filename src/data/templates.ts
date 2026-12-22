export interface TemplateCategory {
  id: string;
  name: string;
  nameEn: string;
}

export type ResourceType = 'download' | 'tool';

export interface Template {
  id: string;
  name: string;
  nameEn: string;
  shortDescription: string;
  fullDescription: string;
  goal: string;
  instructions: string[];
  example: string;
  format: string;
  formatEn: string;
  type: ResourceType;
  category: string;
  image: string;
  demo: boolean;
}

export const templateCategories: TemplateCategory[] = [
  { id: 'business', name: 'Business et entrepreneuriat', nameEn: 'Business & entrepreneurship' },
  { id: 'marketing', name: 'Marketing et communication', nameEn: 'Marketing & communication' },
  { id: 'vente', name: 'Vente et prospection', nameEn: 'Sales & prospecting' },
  { id: 'gestion', name: 'Gestion et organisation', nameEn: 'Management & organization' },
  { id: 'finance', name: 'Finance et comptabilité', nameEn: 'Finance & accounting' },
  { id: 'rh', name: 'Ressources humaines', nameEn: 'Human resources' },
  { id: 'immobilier', name: 'Immobilier', nameEn: 'Real estate' },
  { id: 'education', name: 'Éducation et formation', nameEn: 'Education & training' },
  { id: 'productivite', name: 'Productivité', nameEn: 'Productivity' },
  { id: 'contenu', name: 'Création de contenu', nameEn: 'Content creation' },
  { id: 'ia', name: 'Intelligence artificielle et automatisation', nameEn: 'AI & automation' },
];

export const demoTemplates: Template[] = [
  {
    id: 'business-plan',
    name: 'Modèle de business plan',
    nameEn: 'Business plan template',
    shortDescription: 'Structurez votre projet en présentant marché, offre et prévisions financières.',
    fullDescription:
      'Un business plan complet de dix sections : résumé exécutif, présentation de l’équipe, analyse du marché, proposition de valeur, modèle économique, plan opérationnel, stratégie marketing, prévisions financières sur trois ans, analyse des risques et annexes. Chaque section est accompagnée d’un exemple rédigé pour guider la rédaction.',
    goal: 'Présenter un projet professionnel de manière convaincante, que ce soit pour convaincre une banque, un investisseur ou structurer sa propre réflexion.',
    instructions: [
      'Téléchargez le modèle et ouvrez-le dans votre traitement de texte.',
      'Remplissez chaque section en suivant l’exemple rédigé fourni.',
      'Adaptez les tableaux financiers à vos propres chiffres.',
      'Faites relire le document par une personne extérieure avant de le diffuser.',
    ],
    example:
      'Un entrepreneur qui ouvre un atelier de réparation vélo l’utilise pour chiffrer son investissement de départ, estimer son chiffre d’affaires mensuel et présenter son projet à sa banque.',
    format: 'Document (prêt à personnaliser)',
    formatEn: 'Document (ready to customize)',
    type: 'download',
    category: 'business',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600',
    demo: true,
  },
  {
    id: 'calendrier-editorial',
    name: 'Calendrier éditorial',
    nameEn: 'Editorial calendar',
    shortDescription: 'Planifiez vos contenus sur trois mois : thèmes, canaux et dates de publication.',
    fullDescription:
      'Un calendrier éditorial sur tableur couvrant douze semaines : colonnes pour la date, le thème, le format (article, vidéo, post), le canal de diffusion, le responsable et le statut d’avancement. Inclut un onglet de suivi des idées et un onglet de bilan mensuel.',
    goal: 'Gagner en régularité et en visibilité en organisant la production de contenus à l’avance, sans improviser chaque semaine.',
    instructions: [
      'Dupliquez le calendrier pour chaque trimestre.',
      'Listez d’abord vos thèmes majeurs, puis répartissez-les sur les semaines.',
      'Mettez à jour le statut de chaque contenu chaque semaine.',
      'Faites un bilan en fin de mois avec l’onglet dédié.',
    ],
    example:
      'Une boutique en ligne planifie un mois de conseils produits, un mois de coulisses de l’atelier et un mois de témoignages clients, avec deux publications par semaine.',
    format: 'Tableur (trois onglets)',
    formatEn: 'Spreadsheet (three tabs)',
    type: 'download',
    category: 'marketing',
    image: 'https://images.pexels.com/photos/261579/pexels-photo-261579.jpeg?auto=compress&cs=tinysrgb&w=600',
    demo: true,
  },
  {
    id: 'modele-facture',
    name: 'Modèle de facture',
    nameEn: 'Invoice template',
    shortDescription: 'Facture conforme avec mentions obligatoires, calculs automatiques et numérotation.',
    fullDescription:
      'Un modèle de facture incluant les mentions essentielles : identifiants de l’entreprise et du client, numéro de facture séquentiel, date, description des prestations, taux de TVA, conditions de paiement et mentions légales. Les totaux se calculent automatiquement.',
    goal: 'Facturer ses clients rapidement avec un document professionnel et complet, sans logiciel de comptabilité.',
    instructions: [
      'Complétez une fois vos coordonnées et celles de votre entreprise : elles seront réutilisées.',
      'Dupliquez l’onglet modèle pour chaque nouvelle facture.',
      'Vérifiez que le numéro de facture suit bien la séquence en cours.',
      'Exportez en PDF avant l’envoi au client.',
    ],
    example:
      'Un graphiste indépendant émet une facture de trois prestations avec TVA, exporte en PDF et l’envoie à son client en deux minutes.',
    format: 'Tableur (calculs automatiques)',
    formatEn: 'Spreadsheet (automatic calculations)',
    type: 'download',
    category: 'finance',
    image: 'https://images.pexels.com/photos/210574/pexels-photo-210574.jpeg?auto=compress&cs=tinysrgb&w=600',
    demo: true,
  },
  {
    id: 'fiche-suivi-client',
    name: 'Fiche de suivi client',
    nameEn: 'Client follow-up sheet',
    shortDescription: 'Centralisez l’historique, les besoins et les relances de chaque client.',
    fullDescription:
      'Une fiche structurée par client : coordonnées, historique des échanges, besoins identifiés, propositions en cours, prochaines actions à entreprendre et date de dernière relance. Un onglet synthèse liste tous les clients et leurs statuts.',
    goal: 'Ne plus perdre le fil des relations clients : savoir en un coup d’œil qui relancer, quand, et avec quel historique.',
    instructions: [
      'Créez une fiche par client dès le premier échange.',
      'Notez chaque échange important avec sa date.',
      'Planifiez la prochaine action avant de clore chaque échange.',
      'Passez en revue l’onglet synthèse une fois par semaine.',
    ],
    example:
      'Un agent immobilier suit douze prospects : la fiche lui rappelle de relancer madame D. après sa visite de mardi et de préparer l’estimation demandée par monsieur L.',
    format: 'Tableur (deux onglets)',
    formatEn: 'Spreadsheet (two tabs)',
    type: 'download',
    category: 'vente',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600',
    demo: true,
  },
  {
    id: 'plan-marketing',
    name: 'Modèle de plan marketing',
    nameEn: 'Marketing plan template',
    shortDescription: 'Définissez objectifs, cibles, canaux et budget sur douze mois.',
    fullDescription:
      'Un plan marketing en cinq parties : diagnostic (forces, faiblesses, opportunités), objectifs chiffrés annuels, persona et cibles, plan d’actions par canal avec budget, et tableau de bord de suivi des indicateurs. Chaque partie contient des exemples remplis.',
    goal: 'Arrêter de disperser ses efforts marketing : choisir quelques canaux, un budget clair et des objectifs mesurables.',
    instructions: [
      'Commencez par le diagnostic : soyez honnête sur vos forces et faiblesses.',
      'Fixez trois objectifs maximum, chiffrés et datés.',
      'Choisissez deux à trois canaux prioritaires, pas davantage.',
      'Révisez le tableau de bord chaque mois.',
    ],
    example:
      'Un studio de fitness fixe un objectif de 40 nouveaux abonnements, choisit les réseaux sociaux locaux et le partenariat avec deux entreprises voisines, et suit les inscriptions mensuellement.',
    format: 'Document + tableur de suivi',
    formatEn: 'Document + tracking spreadsheet',
    type: 'download',
    category: 'marketing',
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=600',
    demo: true,
  },
  {
    id: 'gestion-projet',
    name: 'Modèle de gestion de projet',
    nameEn: 'Project management template',
    shortDescription: 'Pilotez un projet : tâches, responsables, échéances et avancement global.',
    fullDescription:
      'Un modèle de pilotage de projet : fiche de cadrage (objectif, périmètre, acteurs, jalons), liste de tâches avec responsable et échéance, diagramme de charge simplifié et état d’avancement calculé automatiquement. Convient aux projets de deux à douze semaines.',
    goal: 'Garder la maîtrise d’un projet d’équipe : qui fait quoi, pour quand, et où en est vraiment le projet.',
    instructions: [
      'Remplissez d’abord la fiche de cadrage avec toutes les parties prenantes.',
      'Découpez le projet en tâches de durée raisonnable (un à trois jours).',
      'Attribuez un responsable nommé et une date à chaque tâche.',
      'Faites un point d’avancement hebdomadaire avec l’équipe.',
    ],
    example:
      'Une équipe de quatre personnes organise le lancement d’un nouveau site web en six semaines : rédaction, design, intégration et tests, chaque piste avec son responsable.',
    format: 'Tableur (trois onglets)',
    formatEn: 'Spreadsheet (three tabs)',
    type: 'download',
    category: 'gestion',
    image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=600',
    demo: true,
  },
  {
    id: 'prompt-assistant-ia',
    name: 'Prompt professionnel pour assistant IA',
    nameEn: 'Professional AI assistant prompt',
    shortDescription: 'Un gabarit de consigne pour obtenir des réponses utiles et fiables d’un agent IA.',
    fullDescription:
      'Un gabarit de prompt en six blocs : rôle de l’assistant, contexte de l’entreprise, mission précise, contraintes de style et de ton, format de réponse attendu et exemples de référence. Livré avec trois variantes pré-remplies : rédaction de réponses clients, synthèse de documents et préparation de comptes rendus de réunion.',
    goal: 'Obtenir des réponses directement exploitables d’un assistant IA, au lieu de résultats génériques à recorriger.',
    instructions: [
      'Copiez le gabarit et remplissez chaque bloc avec vos informations.',
      'Commencez par une mission simple pour tester le résultat.',
      'Ajustez le bloc « format attendu » jusqu’à obtenir le rendu souhaité.',
      'Conservez votre meilleure version comme modèle réutilisable.',
    ],
    example:
      'Un service client pré-remplit le gabarit avec son ton Poli et Direct, ses trois faq principales et le format de réponse attendu ; les agents obtiennent des brouillons prêts à envoyer.',
    format: 'Document (gabarit à copier)',
    formatEn: 'Document (copy-and-fill template)',
    type: 'download',
    category: 'ia',
    image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600',
    demo: true,
  },
  {
    id: 'checklist-recrutement',
    name: 'Checklist de recrutement',
    nameEn: 'Hiring checklist',
    shortDescription: 'De la fiche de poste à l’intégration : toutes les étapes d’un recrutement réussi.',
    fullDescription:
      'Une checklist de recrutement en quatre phases : définition du poste, sourcing des candidatures, entretiens avec grilles d’évaluation, et intégration du nouvel arrivant sur ses quatre premières semaines. Chaque étape est datable et attribuable.',
    goal: 'Structurer un recrutement sans rien oublier, même quand on n’a pas de service RH dédié.',
    instructions: [
      'Ouvrez la checklist dès la décision d’embaucher, pas après.',
      'Cochez chaque étape et datez les décisions importantes.',
      'Utilisez la grille d’entretien pour comparer les candidats à critères égaux.',
      'Préparez la semaine d’intégration avant le premier jour du nouvel arrivant.',
    ],
    example:
      'Une PME de neuf personnes recrute un premier commercial : la checklist couvre la rédaction de l’annonce, le tri des candidatures, trois entretiens structurés et un plan d’intégration d’un mois.',
    format: 'Document (checklist à cocher)',
    formatEn: 'Document (checkable checklist)',
    type: 'download',
    category: 'rh',
    image: 'https://images.pexels.com/photos/5439381/pexels-photo-5439381.jpeg?auto=compress&cs=tinysrgb&w=600',
    demo: true,
  },
  {
    id: 'routine-productivite',
    name: 'Planificateur de semaine',
    nameEn: 'Weekly planner',
    shortDescription: 'Priorisez votre semaine : trois priorités majeures, plages concentrées et revue.',
    fullDescription:
      'Un planificateur hebdomadaire en une page : trois priorités de la semaine, blocs de travail concentré à réserver en premier, liste de tâches secondaires, et revue de fin de semaine en cinq questions. Pensé pour être imprimé ou recopié chaque lundi.',
    goal: 'Commencer chaque semaine avec trois priorités claires au lieu d’une liste interminable qui décourage.',
    instructions: [
      'Chaque lundi, choisissez trois priorités maximum pour la semaine.',
      'Réservez d’abord vos plages de travail concentré dans votre agenda.',
      'Regroupez les petites tâches dans des créneaux dédiés.',
      'Vendredi, répondez aux cinq questions de revue en dix minutes.',
    ],
    example:
      'Un freelance consacre ses matinées de mardi et jeudi à ses deux projets clients, regroupe ses e-mails en fin de journée et clôt sa semaine par la revue du vendredi.',
    format: 'Document (une page, imprimable)',
    formatEn: 'Document (one printable page)',
    type: 'download',
    category: 'productivite',
    image: 'https://images.pexels.com/photos/733856/pexels-photo-733856.jpeg?auto=compress&cs=tinysrgb&w=600',
    demo: true,
  },
];

export const formatPrice = (price: number) =>
  price === 0 ? 'Gratuit' : `${price} €/mois`;
