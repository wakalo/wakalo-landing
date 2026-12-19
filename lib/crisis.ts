// Content and stable URLs for the Crisis Drills pages (/apps/crisis, /en/apps/crisis).
// These URLs are embedded in the iOS app and its App Store listing: do not rename them.

export type Locale = "fr" | "en";
export type CrisisPage = "home" | "privacy" | "support";

export const SITE_URL = "https://wakalo.online";
export const CRISIS_EMAIL = "appcrisishelp@wakalo.online";
// Fill in once the app is published; the badge becomes a link when set.
export const CRISIS_APP_STORE_URL: string | null = null;

export const crisisPaths: Record<Locale, Record<CrisisPage, string>> = {
  fr: {
    home: "/apps/crisis/",
    privacy: "/apps/crisis/confidentialite/",
    support: "/apps/crisis/assistance/",
  },
  en: {
    home: "/en/apps/crisis/",
    privacy: "/en/apps/crisis/privacy/",
    support: "/en/apps/crisis/support/",
  },
};

export const appsIndexPath: Record<Locale, string> = { fr: "/apps/", en: "/en/apps/" };

export const crisisAlternates = (page: CrisisPage, locale: Locale) => ({
  canonical: `${SITE_URL}${crisisPaths[locale][page]}`,
  languages: {
    fr: `${SITE_URL}${crisisPaths.fr[page]}`,
    en: `${SITE_URL}${crisisPaths.en[page]}`,
  },
});

export const crisisCopy = {
  fr: {
    switchLabel: "English",
    switchAria: "Read this page in English",
    appsLabel: "Applications mobiles",
    platform: "iPhone",
    tagline: "Entraînez-vous à gérer des crises, une décision à la fois.",
    description: [
      "Crisis Drills est un jeu solo d'entraînement à la gestion de crise.",
      "Vous affrontez des scénarios réalistes dans 14 domaines : cyber, santé, énergie et eau, transport, juridique, RH, HSE, police, éducation, tourisme et d'autres encore.",
      "À chaque étape, vous faites un choix sous pression et vous en découvrez les conséquences.",
      "Après chaque partie, un rapport fait le point sur vos décisions et renvoie vers des sources officielles.",
      "Un classement et des duels entre amis permettent de vous mesurer aux autres.",
    ],
    keyPointsTitle: "En un coup d'œil",
    keyPoints: ["Jouable sans compte", "Sans publicité", "En français et en anglais", "Sur iPhone"],
    comingSoon: "Bientôt disponible",
    badgeAlt: "Télécharger dans l'App Store",
    badgeSrc: "/apps/app-store-badge-fr.svg",
    badgeWidth: 126.50751,
    privacyLink: "Politique de confidentialité",
    privacyDesc: "Les données utilisées par l'app, et comment les supprimer.",
    supportLink: "Assistance",
    supportDesc: "Questions fréquentes et contact.",
    trademark:
      "Apple, le logo Apple et iPhone sont des marques d'Apple Inc., déposées aux États-Unis et dans d'autres pays. App Store est une marque de service d'Apple Inc.",
    supportTitle: "Assistance",
    supportSubtitle: "Une question sur Crisis Drills ? Les réponses aux questions les plus fréquentes, et un contact si besoin.",
    contactTitle: "Nous écrire",
    contactText: "Écrivez-nous à",
    contactDelay: "Nous répondons sous quelques jours.",
    faqTitle: "Questions fréquentes",
    privacyTitle: "Politique de confidentialité",
    backToApp: "Crisis Drills",
    faq: [
      {
        q: "Faut-il un compte ?",
        a: "Non. Un compte anonyme est créé automatiquement. Se connecter avec Apple ou Google permet de retrouver sa progression sur un autre iPhone.",
      },
      {
        q: "Comment supprimer mon compte ?",
        a: "Dans l'app, Profil › Confidentialité › Supprimer mon compte. Tout ce qui est en ligne est effacé définitivement.",
      },
      {
        q: "Comment effacer seulement les données du téléphone ?",
        a: "Profil › Confidentialité › Effacer ma progression.",
      },
      { q: "Comment changer mon pseudo ?", a: "Dans Profil." },
      { q: "Comment signaler ou bloquer un joueur ?", a: "Depuis le classement, en touchant le joueur." },
      {
        q: "Les rappels ne s'affichent pas ?",
        a: "Vérifiez que les notifications de Crisis sont autorisées dans Réglages › Notifications de l'iPhone.",
      },
      {
        q: "J'ai désinstallé l'app sans supprimer mon compte.",
        a: "Écrivez-nous pour le faire supprimer.",
      },
    ],
    indexTitle: "Applications mobiles",
    indexSubtitle: "Les applications conçues par Wakalo Corp.",
    discover: "Découvrir",
  },
  en: {
    switchLabel: "Français",
    switchAria: "Lire cette page en français",
    appsLabel: "Mobile apps",
    platform: "iPhone",
    tagline: "Practice handling crises, one decision at a time.",
    description: [
      "Crisis Drills is a single-player game for crisis-management training.",
      "You face realistic scenarios in 14 domains: cyber, health, energy and water, transport, legal, HR, HSE, police, education, tourism and more.",
      "At every step, you make a choice under pressure and see what it leads to.",
      "After each game, a report reviews your decisions and points you to official sources.",
      "A leaderboard and duels with friends let you measure yourself against others.",
    ],
    keyPointsTitle: "At a glance",
    keyPoints: ["Play without an account", "No ads", "In English and French", "On iPhone"],
    comingSoon: "Coming soon",
    badgeAlt: "Download on the App Store",
    badgeSrc: "/apps/app-store-badge-en.svg",
    badgeWidth: 119.66407,
    privacyLink: "Privacy policy",
    privacyDesc: "The data the app uses, and how to delete it.",
    supportLink: "Support",
    supportDesc: "Frequently asked questions and contact.",
    trademark:
      "Apple, the Apple logo and iPhone are trademarks of Apple Inc., registered in the U.S. and other countries. App Store is a service mark of Apple Inc.",
    supportTitle: "Support",
    supportSubtitle: "A question about Crisis Drills? Answers to the most common questions, and a way to reach us.",
    contactTitle: "Email us",
    contactText: "Write to us at",
    contactDelay: "We reply within a few days.",
    faqTitle: "Frequently asked questions",
    privacyTitle: "Privacy policy",
    backToApp: "Crisis Drills",
    faq: [
      {
        q: "Do I need an account?",
        a: "No. An anonymous account is created automatically. Signing in with Apple or Google lets you get your progress back on another iPhone.",
      },
      {
        q: "How do I delete my account?",
        a: "In the app, go to Profile › Privacy › Delete my account. Everything stored online is permanently erased.",
      },
      {
        q: "How do I erase only the data on my phone?",
        a: "Profile › Privacy › Erase my progress.",
      },
      { q: "How do I change my username?", a: "In Profile." },
      { q: "How do I report or block a player?", a: "From the leaderboard, by tapping the player." },
      {
        q: "Reminders don't show up?",
        a: "Check that notifications for Crisis are allowed in the iPhone's Settings › Notifications.",
      },
      {
        q: "I uninstalled the app without deleting my account.",
        a: "Email us and we will delete it.",
      },
    ],
    indexTitle: "Mobile apps",
    indexSubtitle: "Apps designed by Wakalo Corp.",
    discover: "Learn more",
  },
} as const;
