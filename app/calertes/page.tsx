import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, FileText, Mail, ShieldCheck } from "lucide-react";
import Footer from "@/components/Footer";
import AppStoreBadge from "@/components/apps/AppStoreBadge";
import HeroIn from "@/components/corp/HeroIn";
import { CALERTES_APP_STORE_URL, CALERTES_EMAIL, calertesCopy } from "@/lib/calertes";

export const metadata: Metadata = {
  title: "Calertes",
  description: calertesCopy.fr.text,
  alternates: { canonical: "https://wakalo.online/calertes/" },
  icons: { apple: "/apps/calertes/icon.png" },
};

const pill =
  "inline-flex items-center rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-sm font-medium text-ink/80 transition-colors hover:border-brand hover:text-brand";

// One page, French then English (#fr / #en), laid out like the Crisis Drills page.
export default function CalertesPage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 pt-24 sm:pt-28">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <nav aria-label="Fil d'Ariane">
            <ol className="flex flex-wrap items-center gap-1 text-ink/60">
              <li>
                <Link href="/apps/" className="hover:text-brand transition-colors">
                  {calertesCopy.fr.appsLabel}
                </Link>
              </li>
              <li aria-hidden className="text-ink/30">›</li>
              <li aria-current="page" className="text-ink">Calertes</li>
            </ol>
          </nav>
          <nav aria-label="Langue / Language" className="flex items-center gap-2">
            <a href="#fr" hrefLang="fr" className={pill}>Français</a>
            <a href="#en" hrefLang="en" lang="en" className={pill}>English</a>
          </nav>
        </div>
      </div>

      {(["fr", "en"] as const).map((lang) => {
        const t = calertesCopy[lang];
        const Title = lang === "fr" ? "h1" : "h2";
        return (
          <article key={lang} id={lang} lang={lang} className={`scroll-mt-20 ${lang === "en" ? "border-t border-ink/10" : ""}`}>
            {/* Hero */}
            <section className="pt-10 pb-12 sm:pt-14 sm:pb-16">
              <div className="max-w-4xl mx-auto px-6 sm:px-8">
                <HeroIn>
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/apps/calertes/icon.png"
                      alt=""
                      width={128}
                      height={128}
                      className="h-24 w-24 rounded-[22.5%] shadow-lg ring-1 ring-ink/10 sm:h-32 sm:w-32"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">iPhone</p>
                      <Title className="mt-2 font-display text-[2.5rem] font-bold leading-[1.05] tracking-tight sm:text-6xl">
                        Calertes
                      </Title>
                    </div>
                  </div>
                </HeroIn>
                <HeroIn delay={0.1}>
                  <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink/80 sm:text-2xl">{t.text}</p>
                </HeroIn>
                <HeroIn delay={0.2} className="mt-10">
                  <AppStoreBadge locale={lang} url={CALERTES_APP_STORE_URL} />
                </HeroIn>
              </div>
            </section>

            {/* Features + help */}
            <section className="pb-12 sm:pb-16">
              <div className="max-w-4xl mx-auto grid gap-6 px-6 sm:px-8 md:grid-cols-5">
                <div className="rounded-[1.5rem] bg-white p-6 ring-1 ring-ink/10 sm:p-8 md:col-span-3">
                  <h3 className="font-display text-xl font-semibold">{t.featuresTitle}</h3>
                  <ul className="mt-5 space-y-3">
                    {t.features.map((f) => (
                      <li key={f} className="flex gap-3 text-ink/80">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint-bright/20 text-brand">
                          <Check aria-hidden className="h-4 w-4" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-[1.5rem] bg-forest-deep p-6 text-paper sm:p-8 md:col-span-2">
                  <h3 className="flex items-center gap-3 font-display text-xl font-semibold">
                    <Mail aria-hidden className="h-5 w-5 text-mint-bright" />
                    {t.helpTitle}
                  </h3>
                  <p className="mt-4 text-paper/80">
                    {t.helpText}{" "}
                    <a href={`mailto:${CALERTES_EMAIL}`} className="font-semibold text-mint-bright underline underline-offset-4 break-all">
                      {CALERTES_EMAIL}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </section>

            {/* Privacy & legal */}
            <section className="pb-16 sm:pb-24">
              <div className="max-w-4xl mx-auto grid gap-6 px-6 sm:px-8 sm:grid-cols-2">
                {[
                  { ...t.privacy, icon: ShieldCheck },
                  { ...t.legal, icon: FileText },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="group flex items-center gap-4 rounded-[1.5rem] bg-white p-6 ring-1 ring-ink/10 transition-shadow hover:shadow-lg"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint-bright/20 text-brand">
                      <l.icon aria-hidden className="h-6 w-6" />
                    </span>
                    <span className="flex items-center gap-2 font-display text-lg font-semibold">
                      {l.label}
                      <ArrowUpRight aria-hidden className="h-4 w-4 text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
              <p className="max-w-4xl mx-auto mt-10 px-6 text-xs leading-relaxed text-ink/45 sm:px-8">{t.trademark}</p>
            </section>
          </article>
        );
      })}

      <Footer hideContact />
    </main>
  );
}
