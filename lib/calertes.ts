// Calertes (iPhone app) page content. URLs /calertes/, /calertes/confidentialite/ and
// /calertes/mentions-legales/ are given to Apple: do not rename them.

export const CALERTES_EMAIL = "appcalerteshelp@wakalo.online";

// Set the App Store link here once the app is published (e.g. "https://apps.apple.com/app/id…"):
// the badge then becomes a download link and "Bientôt disponible / Coming soon" disappears.
export const CALERTES_APP_STORE_URL: string | null = null;

export const calertesCopy = {
  fr: {
    appsLabel: "Applications mobiles",
    text: "Calertes aide à suivre les menaces informatiques dans le monde : fuites de données, arnaques, failles et actualités, avec la source et la date de chaque information.",
    featuresTitle: "Ce que l'application permet :",
    features: [
      "savoir si les services que vous utilisez ont subi une fuite de données ;",
      "vérifier un lien suspect sans l'ouvrir ;",
      "lire l'actualité de la cybersécurité ;",
      "voir sur une carte les pays des victimes ;",
      "poser une question aux autres utilisateurs dans l'Entraide.",
    ],
    helpTitle: "Aide et contact",
    helpText: "Une question ou un problème ? Écrivez à",
    privacy: { label: "Politique de confidentialité", href: "/calertes/confidentialite/#fr" },
    legal: { label: "Mentions légales", href: "/calertes/mentions-legales/#fr" },
    trademark:
      "Apple, le logo Apple et iPhone sont des marques d'Apple Inc., déposées aux États-Unis et dans d'autres pays. App Store est une marque de service d'Apple Inc.",
  },
  en: {
    appsLabel: "Mobile apps",
    text: "Calertes helps you keep track of cyber threats around the world: data breaches, scams, vulnerabilities and news, with the source and date of each piece of information.",
    featuresTitle: "What the app lets you do:",
    features: [
      "find out whether the services you use have suffered a data breach;",
      "check a suspicious link without opening it;",
      "read cybersecurity news;",
      "see on a map the countries of the victims;",
      "ask other users a question in the Community.",
    ],
    helpTitle: "Help and contact",
    helpText: "A question or a problem? Write to",
    privacy: { label: "Privacy policy", href: "/calertes/confidentialite/#en" },
    legal: { label: "Legal notice", href: "/calertes/mentions-legales/#en" },
    trademark:
      "Apple, the Apple logo and iPhone are trademarks of Apple Inc., registered in the U.S. and other countries. App Store is a service mark of Apple Inc.",
  },
} as const;
