import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import DocHero from "@/components/corp/DocHero";
import { appsIndexPath, crisisCopy, crisisPaths, type Locale } from "@/lib/crisis";
import { calertesCopy } from "@/lib/calertes";

export default function AppsIndex({ locale }: { locale: Locale }) {
  const t = crisisCopy[locale];
  const other: Locale = locale === "fr" ? "en" : "fr";
  const apps = [
    { name: "Crisis Drills", href: crisisPaths[locale].home, icon: "/apps/crisis/icon.png", text: t.tagline },
    // Calertes has a single page, French then English (#en)
    { name: "Calertes", href: locale === "fr" ? "/calertes/" : "/calertes/#en", icon: "/apps/calertes/icon.png", text: calertesCopy[locale].text },
  ];

  return (
    <main lang={locale} className="min-h-screen bg-paper text-ink">
      <DocHero eyebrow="Wakalo Corp" title={t.indexTitle} subtitle={t.indexSubtitle}>
        <Link
          href={appsIndexPath[other]}
          hrefLang={other}
          lang={other}
          aria-label={t.switchAria}
          className="mt-8 inline-flex items-center rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-sm font-medium text-ink/80 transition-colors hover:border-brand hover:text-brand"
        >
          {t.switchLabel}
        </Link>
      </DocHero>

      <section className="pb-16 sm:pb-24">
        <ul className="max-w-4xl mx-auto grid gap-6 px-6 sm:px-8">
          {apps.map((app) => (
            <li key={app.name}>
              <Link
                href={app.href}
                className="group flex flex-col gap-5 rounded-[1.5rem] bg-white p-6 ring-1 ring-ink/10 transition-shadow hover:shadow-lg sm:flex-row sm:items-center sm:gap-8 sm:p-8"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={app.icon}
                  alt=""
                  width={96}
                  height={96}
                  className="h-20 w-20 shrink-0 rounded-[22.5%] ring-1 ring-ink/10 sm:h-24 sm:w-24"
                />
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{t.platform}</p>
                  <h2 className="mt-1 font-display text-2xl font-bold">{app.name}</h2>
                  <p className="mt-2 text-ink/70">{app.text}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-semibold text-brand">
                  {t.discover}
                  <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </main>
  );
}
