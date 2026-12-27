import Link from "next/link";
import { ArrowUpRight, Check, LifeBuoy, ShieldCheck } from "lucide-react";
import AppsShell from "./AppsShell";
import AppStoreBadge from "./AppStoreBadge";
import HeroIn from "@/components/corp/HeroIn";
import { CRISIS_APP_STORE_URL, crisisCopy, crisisPaths, type Locale } from "@/lib/crisis";

export default function CrisisHome({ locale }: { locale: Locale }) {
  const t = crisisCopy[locale];
  const other: Locale = locale === "fr" ? "en" : "fr";
  const paths = crisisPaths[locale];

  const links = [
    { href: paths.privacy, label: t.privacyLink, desc: t.privacyDesc, icon: ShieldCheck },
    { href: paths.support, label: t.supportLink, desc: t.supportDesc, icon: LifeBuoy },
  ];

  return (
    <AppsShell locale={locale} altHref={crisisPaths[other].home} crumbs={[{ label: "Crisis Drills" }]}>
      {/* Hero */}
      <section className="pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <HeroIn>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/apps/crisis/icon.png"
                alt=""
                width={128}
                height={128}
                className="h-24 w-24 rounded-[22.5%] shadow-lg ring-1 ring-ink/10 sm:h-32 sm:w-32"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{t.platform}</p>
                <h1 className="mt-2 font-display text-[2.5rem] font-bold leading-[1.05] tracking-tight sm:text-6xl">
                  Crisis Drills
                </h1>
              </div>
            </div>
          </HeroIn>
          <HeroIn delay={0.1}>
            <p className="mt-8 max-w-2xl font-display text-2xl font-semibold leading-snug sm:text-3xl">{t.tagline}</p>
          </HeroIn>
          <HeroIn delay={0.2} className="mt-10">
            <AppStoreBadge locale={locale} url={CRISIS_APP_STORE_URL} />
          </HeroIn>
        </div>
      </section>

      {/* Description + key points */}
      <section className="pb-16 sm:pb-24">
        <div className="max-w-4xl mx-auto grid gap-10 px-6 sm:px-8 md:grid-cols-5">
          <div className="space-y-4 text-lg leading-relaxed text-ink/75 md:col-span-3">
            {t.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="rounded-[1.5rem] bg-white p-6 ring-1 ring-ink/10 sm:p-8 md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{t.keyPointsTitle}</h2>
            <ul className="mt-5 space-y-3">
              {t.keyPoints.map((k) => (
                <li key={k} className="flex items-center gap-3 font-medium">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint-bright/20 text-brand">
                    <Check aria-hidden className="h-4 w-4" />
                  </span>
                  {k}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Privacy & support */}
      <section className="pb-16 sm:pb-24">
        <div className="max-w-4xl mx-auto grid gap-6 px-6 sm:px-8 sm:grid-cols-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group flex h-full flex-col rounded-[1.5rem] bg-white p-6 ring-1 ring-ink/10 transition-shadow hover:shadow-lg sm:p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-bright/20 text-brand">
                <l.icon aria-hidden className="h-6 w-6" />
              </span>
              <h2 className="mt-6 flex items-center gap-2 font-display text-xl font-semibold">
                {l.label}
                <ArrowUpRight aria-hidden className="h-4 w-4 text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </h2>
              <p className="mt-2 text-ink/60">{l.desc}</p>
            </Link>
          ))}
        </div>
        <p className="max-w-4xl mx-auto mt-12 px-6 text-xs leading-relaxed text-ink/45 sm:px-8">{t.trademark}</p>
      </section>
    </AppsShell>
  );
}
