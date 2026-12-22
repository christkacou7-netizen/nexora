export interface AgentFeature {
  title: string;
  text: string;
}

export interface Agent {
  id: string;
  name: string;
  specialty: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  demo: boolean;
  features: AgentFeature[];
  benefits: string[];
}

export interface AgentCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const categories: AgentCategory[] = [
  { id: 'marketing', name: 'Marketing', description: 'Campagnes, contenus et visibilité', icon: 'Megaphone' },
  { id: 'vente', name: 'Vente', description: 'Prospection et conversion', icon: 'TrendingUp' },
  { id: 'immobilier', name: 'Immobilier', description: 'Annonces, visites et suivi clients', icon: 'Building2' },
  { id: 'finance', name: 'Finance', description: 'Budgets, analyses et suivi', icon: 'LineChart' },
  { id: 'administration', name: 'Administration', description: 'Tâches de gestion quotidienne', icon: 'FolderKanban' },
  { id: 'service-client', name: 'Service client', description: 'Assistance automatisée 24/7', icon: 'Headset' },
  { id: 'rh', name: 'Ressources humaines', description: 'Recrutement et suivi des équipes', icon: 'Users' },
  { id: 'education', name: 'Éducation', description: 'Apprentissage et formation', icon: 'GraduationCap' },
  { id: 'informatique', name: 'Informatique', description: 'Code, outils et support technique', icon: 'Code2' },
  { id: 'automatisation', name: 'Automatisation', description: 'Processus et flux de travail', icon: 'Workflow' },
  { id: 'creativite', name: 'Créativité', description: 'Design, idées et contenus originaux', icon: 'Palette' },
];

type Seed = Omit<Agent, 'demo' | 'features' | 'benefits'> & {
  features?: AgentFeature[];
  benefits?: string[];
};

const seeds: Seed[] = [
  // Marketing
  { id: 'a1', name: 'Nexora Campaigns', specialty: 'Marketing', category: 'marketing', price: 29, rating: 4.8, image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Prépare vos campagnes marketing : planification, messages, canaux et suivi des résultats.' },
  { id: 'a2', name: 'CopyWriter Pro', specialty: 'Marketing', category: 'marketing', price: 19, rating: 4.6, image: 'https://images.pexels.com/photos/261579/pexels-photo-261579.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Rédige articles, newsletters et publications pour les réseaux sociaux dans le ton de votre marque.' },
  // Vente
  { id: 'a3', name: 'LeadHunter', specialty: 'Vente', category: 'vente', price: 39, rating: 4.7, image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Identifie des prospects qualifiés et prépare des séquences de contact personnalisées.' },
  { id: 'a4', name: 'DealCloser', specialty: 'Vente', category: 'vente', price: 45, rating: 4.5, image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Accompagne vos négociations avec des arguments, relances et propositions adaptés à chaque client.' },
  // Immobilier
  { id: 'a5', name: 'ImmoMatch', specialty: 'Immobilier', category: 'immobilier', price: 35, rating: 4.4, image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Associe les biens aux profils d’acheteurs et rédige des annonces immobilières attractives.' },
  { id: 'a6', name: 'VisiteFacile', specialty: 'Immobilier', category: 'immobilier', price: 25, rating: 4.3, image: 'https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Organise les visites, envoie les rappels et assure le suivi après chaque rendez-vous.' },
  // Finance
  { id: 'a7', name: 'DataSense', specialty: 'Finance', category: 'finance', price: 49, rating: 4.9, image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Transforme vos chiffres en tableaux de bord clairs et en recommandations concrètes.' },
  { id: 'a8', name: 'BudgetPilot', specialty: 'Finance', category: 'finance', price: 39, rating: 4.5, image: 'https://images.pexels.com/photos/210574/pexels-photo-210574.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Suit vos dépenses, alerte sur les écarts et projette vos budgets sur les mois à venir.' },
  // Administration
  { id: 'a9', name: 'AdminFlow', specialty: 'Administration', category: 'administration', price: 19, rating: 4.2, image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Classe vos documents, prépare vos courriers et centralise vos tâches administratives.' },
  { id: 'a10', name: 'MeetingScribe', specialty: 'Administration', category: 'administration', price: 15, rating: 4.3, image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Résume vos réunions, extrait les décisions clés et prépare les comptes rendus.' },
  // Service client
  { id: 'a11', name: 'Nexora Support+', specialty: 'Service client', category: 'service-client', price: 29, rating: 4.8, image: 'https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Répond aux questions clients en continu, qualifie les demandes et transmet les cas complexes.' },
  { id: 'a12', name: 'FeedbackLoop', specialty: 'Service client', category: 'service-client', price: 24, rating: 4.4, image: 'https://images.pexels.com/photos/7376/startup-photos.jpg?auto=compress&cs=tinysrgb&w=600', description: 'Collecte les avis clients, analyse la satisfaction et propose des pistes d’amélioration.' },
  // RH
  { id: 'a13', name: 'TalentScout', specialty: 'Ressources humaines', category: 'rh', price: 42, rating: 4.6, image: 'https://images.pexels.com/photos/5439381/pexels-photo-5439381.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Pré-sélectionne les candidatures et prépare des questions d’entretien ciblées.' },
  { id: 'a14', name: 'OnboardMate', specialty: 'Ressources humaines', category: 'rh', price: 28, rating: 4.3, image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Accueille les nouveaux collaborateurs avec un parcours d’intégration clair et personnalisé.' },
  // Éducation
  { id: 'a15', name: 'LearnPath', specialty: 'Éducation', category: 'education', price: 22, rating: 4.7, image: 'https://images.pexels.com/photos/4145153/pexels-photo-4145153.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Crée des parcours d’apprentissage, des quiz et des fiches de révision adaptés à chaque niveau.' },
  { id: 'a16', name: 'TutorMind', specialty: 'Éducation', category: 'education', price: 26, rating: 4.5, image: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Explique les notions difficiles pas à pas et propose des exercices corrigés.' },
  // Informatique
  { id: 'a17', name: 'CodeAssist', specialty: 'Informatique', category: 'informatique', price: 35, rating: 4.5, image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Génère du code, révise les modifications et documente vos projets automatiquement.' },
  { id: 'a18', name: 'HelpDesk AI', specialty: 'Informatique', category: 'informatique', price: 32, rating: 4.4, image: 'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Diagnostique les incidents courants, propose des solutions et escalade les cas bloqués.' },
  // Automatisation
  { id: 'a19', name: 'FlowMaster', specialty: 'Automatisation', category: 'automatisation', price: 45, rating: 4.7, image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Connecte vos outils et automatise vos tâches répétitives sans une ligne de code.' },
  { id: 'a20', name: 'ReportGen', specialty: 'Automatisation', category: 'automatisation', price: 30, rating: 4.4, image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Compile vos données et génère des rapports périodiques prêts à partager.' },
  // Créativité
  { id: 'a21', name: 'BrandSketch', specialty: 'Créativité', category: 'creativite', price: 25, rating: 4.4, image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Crée des maquettes, décline des visuels pour vos campagnes et harmonise votre identité.' },
  { id: 'a22', name: 'IdeaForge', specialty: 'Créativité', category: 'creativite', price: 18, rating: 4.2, image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Stimule vos séances de brainstorming avec des idées fraîches, classées et argumentées.' },
];

const featureLibrary: Record<string, AgentFeature[]> = {
  marketing: [
    { title: 'Planification', text: 'Construit un calendrier de publication adapté à vos objectifs.' },
    { title: 'Rédaction', text: 'Produit des textes prêts à diffuser sur chaque canal.' },
    { title: 'Analyse', text: 'Mesure les performances et propose des ajustements.' },
  ],
  default: [
    { title: 'Mise en place guidée', text: 'Configuration pas à pas, sans compétence technique.' },
    { title: 'Fonctionnement continu', text: 'Travaille pour vous chaque jour, sans interruption.' },
    { title: 'Résultats suivis', text: 'Un suivi clair des actions réalisées et des résultats obtenus.' },
  ],
};

const benefitLibrary = [
  'Fait gagner un temps précieux sur les tâches répétitives',
  'S’adapte à votre activité et à vos outils du quotidien',
  'Qualité constante, sans formation longue ni technicité',
];

export const demoAgents: Agent[] = seeds.map((seed) => ({
  ...seed,
  demo: true,
  features: seed.features ?? featureLibrary[seed.category] ?? featureLibrary.default,
  benefits: seed.benefits ?? benefitLibrary,
}));

export const libraryAgents: Agent[] = demoAgents.slice(0, 3).map((a) => ({ ...a, price: 0 }));

export const formatPrice = (price: number) =>
  price === 0 ? 'Gratuit' : `${price} €/mois`;
