import type { LoveResumeForm, PrivacyLevel, ReferenceEntry, RelationshipEntry } from '../types';

export interface GuideExample {
  slug: string;
  language: 'fr' | 'en';
  path: string;
  label: string;
  form: LoveResumeForm;
}

interface ExampleContent {
  fullName: string;
  role: string;
  bio: string;
  traits: string[];
  values: string[];
  privacy?: PrivacyLevel;
  relationship: Omit<RelationshipEntry, 'id'>;
  reference: Omit<ReferenceEntry, 'id'>;
  skills: [name: string, level: number][];
}

const guideExample = (
  slug: string,
  language: GuideExample['language'],
  label: string,
  content: ExampleContent
): GuideExample => ({
  slug,
  language,
  path: language === 'en' ? `/en/${slug}` : `/${slug}`,
  label,
  form: {
    fullName: content.fullName,
    role: content.role,
    bio: content.bio,
    personalityTraits: content.traits,
    values: content.values,
    privacy: content.privacy ?? 'semi-private',
    relationships: [{ id: `${slug}-relationship`, ...content.relationship }],
    references: [{ id: `${slug}-reference`, ...content.reference }],
    coupleSkills: content.skills.map(([name, level], index) => ({
      id: `${slug}-skill-${index}`,
      name,
      level
    }))
  }
});

/** Exemples ouverts depuis les guides via `?example=<slug>`. Personnes inventées. */
export const GUIDE_EXAMPLES: readonly GuideExample[] = [
  guideExample('cv-petit-ami', 'fr', 'CV de petit ami', {
    fullName: 'Hugo Lambert',
    role: 'Candidat au poste de petit ami, disponible immédiatement',
    bio: 'Je réponds aux messages, je retiens les prénoms de tes collègues et je sais faire trois plats sans regarder la recette. Je cherche un poste à durée indéterminée, avec des dimanches partagés et un vrai travail d’équipe.',
    traits: ['Attentif', 'Ponctuel', 'Drôle malgré lui'],
    values: ['Honnêteté', 'Respect', 'Complicité'],
    relationship: {
      partnerName: 'Manon',
      startDate: '2021-03',
      endDate: '2023-09',
      duration: '2 ans 6 mois',
      reason: 'Deux villes, deux projets, et beaucoup de respect.'
    },
    reference: {
      name: 'Inès',
      relation: 'Sa sœur',
      quote: 'Il a appris à s’excuser. Je peux en témoigner, j’étais là.',
      type: 'honest'
    },
    skills: [['Écoute active', 9], ['Cuisine du dimanche', 7], ['Montage de meubles', 5], ['Câlins', 10]]
  }),
  guideExample('cv-amoureux-drole', 'fr', 'CV amoureux drôle', {
    fullName: 'Sacha Petitjean',
    role: 'Directeur·rice général·e des grasses matinées',
    bio: 'Dix ans d’expérience en gestion de plaids et en arbitrage de débats sur le choix du film. J’ai piloté la fusion de deux étagères à épices sans licenciement. Objectif du trimestre : finir une série sans prendre d’avance.',
    traits: ['Orienté·e canapé', 'Agile au petit-déjeuner', 'Force de proposition pour l’apéro'],
    values: ['Partage des frites', 'Transparence sur les spoilers', 'Sieste durable'],
    relationship: {
      partnerName: 'Alix',
      startDate: '2020-01',
      endDate: '2021-04',
      duration: '1 an 3 mois',
      reason: 'Restructuration : désaccord stratégique sur la température de la chambre.'
    },
    reference: {
      name: 'Jo',
      relation: 'Coloc et témoin',
      quote: 'Excellente gestion de crise quand il n’y a plus de fromage.',
      type: 'fun'
    },
    skills: [['Négociation de la couette', 8], ['Pilotage de télécommande', 9], ['Réunion du dimanche soir', 6], ['Lecture de notice', 2]]
  }),
  guideExample('idee-saint-valentin', 'fr', 'Idée Saint-Valentin', {
    fullName: 'Noé Garnier',
    role: 'Ton Valentin, candidat à son propre renouvellement',
    bio: 'En poste à tes côtés depuis trois ans, je souhaite prolonger mon contrat. Parmi mes réussites : notre week-end sous la pluie, ton gâteau d’anniversaire presque droit et toutes les fois où j’ai gardé le dernier carré de chocolat pour toi.',
    traits: ['Fidèle au poste', 'Tendre', 'Toujours partant'],
    values: ['Nous deux', 'Les petits gestes', 'Les fous rires'],
    privacy: 'public',
    relationship: {
      partnerName: 'Toi',
      startDate: '2023-11',
      endDate: '',
      duration: 'Contrat en cours',
      reason: 'Aucune fin prévue.'
    },
    reference: {
      name: 'Le chat',
      relation: 'Colocataire exigeant',
      quote: 'Il se lève pour me nourrir. Gardez-le.',
      type: 'fun'
    },
    skills: [['Petit-déjeuner au lit', 8], ['Souvenir des dates', 7], ['Massage des épaules', 9], ['Surprises', 8]]
  }),
  guideExample('boyfriend-resume', 'en', 'Boyfriend resume', {
    fullName: 'Ethan Brooks',
    role: 'Applying for the position of your boyfriend',
    bio: 'Reliable texter with a proven record of remembering how you take your coffee. I bring snacks to every road trip and have never said “calm down” twice. Seeking a long-term role with room for growth and shared dessert.',
    traits: ['Thoughtful', 'Good listener', 'Early to the airport'],
    values: ['Honesty', 'Kindness', 'Teamwork'],
    relationship: {
      partnerName: 'Megan',
      startDate: '2021-05',
      endDate: '2023-02',
      duration: '1 year 9 months',
      reason: 'Her dream job moved abroad. We parted as friends.'
    },
    reference: {
      name: 'Chloe',
      relation: 'His sister',
      quote: 'He cries at animal movies and fixes my laptop. Hire him.',
      type: 'honest'
    },
    skills: [['Active listening', 9], ['Pancakes', 8], ['Parallel parking', 6], ['Hugs', 10]]
  }),
  guideExample('dating-resume', 'en', 'Dating resume', {
    fullName: 'Riley Morgan',
    role: 'Single, curious and open to a second coffee',
    bio: 'I like bookshops, long walks with a destination and people who are kind to waiters. I am better in person than over text. Looking for something steady that starts slowly, with someone who has their own hobbies.',
    traits: ['Curious', 'Easygoing', 'Direct'],
    values: ['Independence', 'Humor', 'Trust'],
    relationship: {
      partnerName: 'Jamie',
      startDate: '2019-09',
      endDate: '2022-06',
      duration: '2 years 9 months',
      reason: 'We wanted different things and said so kindly.'
    },
    reference: {
      name: 'Priya',
      relation: 'Best friend since college',
      quote: 'Will plan the whole trip, then let you pick the restaurant.',
      type: 'fun'
    },
    skills: [['Conversation', 9], ['Planning dates', 8], ['Conflict resolution', 7], ['Karaoke', 4]]
  })
];

export const findGuideExample = (slug: string | null): GuideExample | undefined =>
  GUIDE_EXAMPLES.find((example) => example.slug === slug);
