import Link from "next/link";
import { ArrowUpRight, Mail, Plus } from "lucide-react";
import AppsShell from "./AppsShell";
import HeroIn from "@/components/corp/HeroIn";
import { CRISIS_EMAIL, crisisCopy, crisisPaths, type Locale } from "@/lib/crisis";

export default function CrisisSupport({ locale }: { locale: Locale }) {
  const t = crisisCopy[locale];
  const other: Locale = locale === "fr" ? "en" : "fr";
  const paths = crisisPaths[locale];

  return (
    <AppsShell
      locale={locale}
      altHref={crisisPaths[other].support}
      crumbs={[{ label: t.backToApp, href: paths.home }, { label: t.supportTitle }]}
    >
      <section className="pt-10 pb-10 sm:pt-14 sm:pb-14">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <HeroIn>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Crisis Drills</p>
            <h1 className="mt-4 font-display text-[2.5rem] font-bold leading-[1.05] tracking-tight sm:text-6xl">
              {t.supportTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-ink/70">{t.supportSubtitle}</p>
          </HeroIn>
        </div>
      </section>

      {/* Contact */}
      <section className="pb-12 sm:pb-16">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <div className="rounded-[1.5rem] bg-forest-deep p-6 text-paper sm:p-10">
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold">
              <Mail aria-hidden className="h-6 w-6 text-mint-bright" />
              {t.contactTitle}
            </h2>
            <p className="mt-4 text-paper/80">
              {t.contactText}{" "}
              <a href={`mailto:${CRISIS_EMAIL}`} className="font-semibold text-mint-bright underline underline-offset-4 break-all">
                {CRISIS_EMAIL}
              </a>
            </p>
            <p className="mt-2 text-paper/60">{t.contactDelay}</p>
          </div>
        </div>
      </section>

      {/* FAQ: native <details>, works without JS */}
      <section className="pb-12 sm:pb-16">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <h2 className="font-display text-[2rem] font-bold leading-tight tracking-tight sm:text-4xl">{t.faqTitle}</h2>
          <div className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
            {t.faq.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus aria-hidden className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <Link
            href={paths.privacy}
            className="group inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark"
          >
            {t.privacyLink}
            <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </section>
    </AppsShell>
  );
}
