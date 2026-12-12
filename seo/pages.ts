export interface GuidePage {
  /** Même slug que l'exemple associé dans src/content/examples.ts. */
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  cta: string;
  /** Slug de la page équivalente dans l'autre langue, si elle existe. */
  alternate?: string;
}

export const GUIDE_PAGES: readonly GuidePage[] = [
  {
    slug: 'cv-petit-ami',
    alternate: 'boyfriend-resume',
    title: 'CV de petit ami : exemple et modèle gratuit en PDF',
    description:
      'Un exemple de CV de petit ami à personnaliser : quoi écrire, quelles compétences citer et les erreurs à éviter. PDF gratuit, sans inscription.',
    h1: 'CV de petit ami : l’exemple à personnaliser',
    intro:
      'Tu postules au poste de petit ami et tu veux marquer des points avec humour ? Voici un exemple complet, des conseils pour l’adapter et un modèle à télécharger en PDF.',
    sections: [
      {
        heading: 'Que mettre dans un CV de petit ami ?',
        paragraphs: [
          'Garde la structure d’un vrai CV, c’est elle qui crée le décalage. Commence par ton nom et une accroche, comme « Candidat au poste de petit ami, disponible immédiatement ». Ajoute une bio de deux à quatre phrases, tes traits de caractère, ce qui compte pour toi et quelques compétences notées sur dix.',
          'Le parcours amoureux joue le rôle de l’expérience professionnelle. Une ou deux lignes suffisent : une période, une durée et une raison de départ formulée avec élégance. Termine par l’avis d’un proche, qui remplace la lettre de recommandation.'
        ]
      },
      {
        heading: 'Les compétences qui font mouche',
        paragraphs: [
          'Les plus efficaces sont concrètes. « Je retiens les prénoms de tes collègues » touche davantage que « attentionné ». Cherche les petites choses que tu fais vraiment : préparer le café, conduire la nuit, écouter sans regarder ton téléphone.',
          'Glisse aussi une note volontairement basse. Un 5 sur 10 en montage de meubles rend les autres crédibles et donne une bonne raison de te répondre. Si tu hésites, demande à un ami ce qu’il dirait de toi : la réponse fait souvent une excellente ligne.'
        ]
      },
      {
        heading: 'Les erreurs à éviter',
        paragraphs: [
          'Ne règle pas tes comptes. Une pique sur une ancienne relation fait douter de toi, pas d’elle. Évite également les noms de famille, les adresses et tout détail que la personne concernée n’aimerait pas voir circuler.',
          'Reste court : une page se lit avec le sourire, trois pages se parcourent. Relis enfin ton CV en imaginant la personne qui va le recevoir. Si une blague demande une explication, remplace-la par quelque chose de simple et de sincère.'
        ]
      }
    ],
    cta: 'Personnaliser ce CV de petit ami'
  },
  {
    slug: 'cv-amoureux-drole',
    title: 'CV amoureux drôle : exemple à personnaliser en PDF',
    description:
      'Un exemple de CV amoureux drôle qui détourne le jargon d’entreprise, avec des formules à reprendre et un PDF gratuit à envoyer à tes amis.',
    h1: 'Un CV amoureux drôle, version grande entreprise',
    intro:
      'Réunions du dimanche soir, arbitrage de la couette, pilotage de la télécommande : ta vie sentimentale mérite un vrai jargon d’entreprise. Pars de cet exemple et remplace tout par tes propres dossiers.',
    sections: [
      {
        heading: 'Pourquoi le ton corporate fonctionne',
        paragraphs: [
          'Le comique vient du contraste : une situation minuscule décrite avec le plus grand sérieux. « Fusion de deux étagères à épices sans licenciement » fait sourire parce que tout le monde connaît la scène et que personne ne la raconte ainsi.',
          'Tiens ce ton du début à la fin. Donne-toi un titre ronflant, fixe un objectif trimestriel, annonce une restructuration. Plus la forme est rigide, plus le contenu peut être absurde. Inutile d’ajouter des points d’exclamation : le sérieux fait tout le travail.'
        ]
      },
      {
        heading: 'Des formules à détourner',
        paragraphs: [
          'Pour l’accroche, essaie « Responsable du dernier morceau de pizza » ou « Consultant·e senior en siestes ». Pour les compétences, pense « Négociation de la couette », « Veille concurrentielle sur les séries » ou « Gestion de crise sans fromage ».',
          'Pour les ruptures, reste dans le registre du service juridique : « désaccord stratégique sur la température de la chambre », « fin de période d’essai d’un commun accord ». Pour les avis, donne la parole à ta colocation, à ta grand-mère ou à ton chien, avec une seule phrase courte chacun.'
        ]
      },
      {
        heading: 'Drôle, mais jamais méchant',
        paragraphs: [
          'La meilleure cible, c’est toi. Moque-toi de tes retards, de ta cuisine ou de ta playlist, pas du physique ni des fragilités d’une autre personne. Un ex doit pouvoir lire ton CV et rire avec toi.',
          'Si tu comptes le partager dans un groupe, choisis l’option « Sans les prénoms » avant l’export : le parcours et les avis restent, mais les prénoms et le lien de chaque proche avec toi sont masqués. Si ta blague repose sur l’avis de ton chien, garde plutôt la version complète avec des prénoms inventés.'
        ]
      }
    ],
    cta: 'Détourner ce CV drôle'
  },
  {
    slug: 'idee-saint-valentin',
    title: 'Idée Saint-Valentin originale : offre ton CV amoureux',
    description:
      'Une idée de Saint-Valentin originale et gratuite : un CV amoureux rempli de vos souvenirs, à imprimer ou à envoyer en PDF. Exemple et conseils.',
    h1: 'Idée Saint-Valentin : repostule auprès de ton amour',
    intro:
      'Tu cherches un cadeau personnel, gratuit et prêt ce soir ? Rédige un CV pour demander le renouvellement de ton contrat amoureux. Il se remplit avec vos souvenirs et tient sur une feuille.',
    sections: [
      {
        heading: 'Pourquoi cette idée touche juste',
        paragraphs: [
          'Un bouquet dit « je pense à toi ». Un CV amoureux dit « je me souviens ». Il rassemble des détails que vous seuls connaissez : le week-end raté sous la pluie, le gâteau penché, la chanson de la voiture.',
          'Il fonctionne aussi quand le budget est serré ou que la date approche un peu trop vite. Le temps que tu passes à choisir les souvenirs se voit à la lecture, et c’est précisément ce qui en fait un cadeau.'
        ]
      },
      {
        heading: 'Comment le personnaliser pour votre couple',
        paragraphs: [
          'Dans la bio, remplace les qualités générales par trois moments précis. Dans le parcours, inscris votre histoire comme un poste toujours occupé : date de début, « contrat en cours », aucune fin prévue. La date de votre rencontre suffit à faire passer l’émotion.',
          'Pour les compétences, note ce que l’autre apprécie vraiment, du petit-déjeuner au lit au massage des épaules. Confie l’avis final au chat, à un enfant ou à l’ami qui vous a présentés. Une promesse réaliste pour l’année à venir fera une belle dernière phrase.'
        ]
      },
      {
        heading: 'L’imprimer et l’offrir',
        paragraphs: [
          'L’exemple affiche tous les prénoms, puisque ce CV ne s’adresse qu’à une personne. Télécharge le PDF au format A4. Un papier un peu épais change tout. Glisse la feuille dans une pochette de candidature, une enveloppe ou sous l’assiette du petit-déjeuner.',
          'Vous êtes loin l’un de l’autre ? Envoie le fichier le matin avec un message très officiel : « Veuillez trouver ci-joint ma candidature. » Prévois ensuite un entretien, au restaurant ou en visio, pour entendre la réponse.'
        ]
      }
    ],
    cta: 'Préparer mon CV de Saint-Valentin'
  },
  {
    slug: 'boyfriend-resume',
    alternate: 'cv-petit-ami',
    title: 'Boyfriend Resume: Free Template and Funny Example',
    description:
      'A funny boyfriend resume example you can edit and download as a PDF. See what to write, which skills to list and how to send it. Free, no sign-up.',
    h1: 'Boyfriend resume: a funny example you can edit',
    intro:
      'Applying to be someone’s boyfriend? Treat it like the job it is. Start from this example, swap in your own stories and download a one-page PDF worth replying to.',
    sections: [
      {
        heading: 'What to write in a boyfriend resume',
        paragraphs: [
          'Keep the shape of a real resume, because the format is half the joke. Open with your name and a headline such as “Applying for the position of your boyfriend”. Follow with a short bio, three personality traits, three values and a handful of rated skills.',
          'Your dating history stands in for work experience. One entry is plenty: the dates, how long it lasted and a gracious reason for leaving. Close with a reference from a sibling or a close friend, since nobody sells you quite like someone who has seen you cry at a movie.'
        ]
      },
      {
        heading: 'Boyfriend skills worth listing',
        paragraphs: [
          'Specific beats impressive. “Remembers how you take your coffee” says more than “caring”. Good options include active listening, pancakes, airport pickups, spider removal, assembling furniture and knowing when to simply bring snacks.',
          'Rate each one honestly. A perfect score in hugs feels earned when parallel parking only gets a six. If you are stuck, scroll through your recent messages and look for the last time somebody thanked you. That is probably a skill.'
        ]
      },
      {
        heading: 'How to send it without making it weird',
        paragraphs: [
          'Timing matters more than wording. A boyfriend resume lands best with someone you already talk to, as a playful way to ask them out, or with a partner who will enjoy seeing you reapply. With a near stranger, start with a normal conversation.',
          'Attach the PDF with a deadpan line like “Please find my application attached”. Keep exes out of the punchlines, remove their names with the privacy option if you plan to share the file, and leave room for an easy no. A good application never demands an answer.'
        ]
      }
    ],
    cta: 'Edit this boyfriend resume'
  },
  {
    slug: 'dating-resume',
    title: 'Dating Resume: Free Template and Example (PDF)',
    description:
      'Make a dating resume that sounds like you. Get an honest example, tips on what to keep private and a free one-page PDF. No account needed.',
    h1: 'Dating resume: an honest example and free template',
    intro:
      'A dating resume sums up who you are, what you value and what you are looking for on a single page. Use this example to write one that is warm, clear and still a little fun.',
    sections: [
      {
        heading: 'What is a dating resume?',
        paragraphs: [
          'It borrows the layout of a job resume to introduce you as a person to date. Instead of employers and degrees, it covers your personality, your values, a light version of your relationship history and what friends say about you.',
          'Some people make one as a joke. Others find that writing it helps them name what they actually want. Both are good reasons. If “looking for something steady that starts slowly” takes you ten minutes to phrase, those ten minutes were useful.'
        ]
      },
      {
        heading: 'What to share and what to keep private',
        paragraphs: [
          'Share what would come up on a pleasant first date: hobbies, pace, sense of humor, a deal-breaker or two. Leave out your address, phone number, workplace, last name and anything medical or financial. A file can always be forwarded.',
          'Be just as careful with other people. You can hide first names before exporting, or remove your history and reviews altogether. Your answers stay in your own browser while you write, so nothing is sent anywhere unless you decide to share the PDF.'
        ]
      },
      {
        heading: 'Using it with friends or dating apps',
        paragraphs: [
          'Friends who enjoy matchmaking need material. Give them your dating resume and they can introduce you without inventing a description. You can also turn it into an evening: everyone fills one in, then the group guesses who wrote what.',
          'On an app, use it as a draft rather than an attachment. Your headline can become the first line of your profile, the best skill can become a prompt answer, and the full page can wait until a conversation is going well. Update it when your answers change.'
        ]
      }
    ],
    cta: 'Edit this dating resume'
  }
];
