import type { Metadata } from "next";
import Footer from "@/components/Footer";

const EMAIL = "appcalerteshelp@wakalo.online";

export const metadata: Metadata = {
  title: "Calertes",
  description:
    "Calertes aide à suivre les menaces informatiques dans le monde : fuites de données, arnaques, failles et actualités, avec la source et la date de chaque information.",
  alternates: { canonical: "https://wakalo.online/calertes/" },
};

const content = {
  fr: {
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
    linksTitle: "Liens",
    privacy: { label: "Politique de confidentialité", href: "/calertes/confidentialite/#fr" },
    legal: { label: "Mentions légales", href: "/calertes/mentions-legales/#fr" },
  },
  en: {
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
    linksTitle: "Links",
    privacy: { label: "Privacy policy", href: "/calertes/confidentialite/#en" },
    legal: { label: "Legal notice", href: "/calertes/mentions-legales/#en" },
  },
} as const;

export default function CalertesPage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <div className="legal-doc max-w-3xl mx-auto px-6 sm:px-8 pt-24 sm:pt-28 pb-16 sm:pb-24">
        <nav>
          <a href="#fr">Français</a> · <a href="#en">English</a>
        </nav>
        {(["fr", "en"] as const).map((lang) => {
          const t = content[lang];
          return (
            <article key={lang} lang={lang} id={lang}>
              <h1>Calertes</h1>
              <section>
                <p>{t.text}</p>
              </section>
              <section>
                <h2>{t.featuresTitle}</h2>
                <ul>
                  {t.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </section>
              <section>
                <h2>{t.helpTitle}</h2>
                <p>
                  {t.helpText} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </p>
              </section>
              <section>
                <h2>{t.linksTitle}</h2>
                <ul className="links">
                  <li>
                    <a href={t.privacy.href}>{t.privacy.label}</a>
                  </li>
                  <li>
                    <a href={t.legal.href}>{t.legal.label}</a>
                  </li>
                </ul>
              </section>
            </article>
          );
        })}
      </div>
      <Footer hideContact />
    </main>
  );
}
