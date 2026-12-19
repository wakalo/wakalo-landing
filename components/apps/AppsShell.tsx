import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight, Languages } from "lucide-react";
import Footer from "@/components/Footer";
import { appsIndexPath, crisisCopy, type Locale } from "@/lib/crisis";

type Crumb = { label: string; href?: string };

type AppsShellProps = {
  locale: Locale;
  // Same page in the other language
  altHref: string;
  crumbs: Crumb[];
  children: ReactNode;
};

// Frame for the /apps pages: breadcrumb + language switch, plain links so it works without JS.
// The root layout sets <html lang="fr">, so English content declares its own lang here.
export default function AppsShell({ locale, altHref, crumbs, children }: AppsShellProps) {
  const t = crisisCopy[locale];
  const altLocale: Locale = locale === "fr" ? "en" : "fr";
  const trail: Crumb[] = [{ label: t.appsLabel, href: appsIndexPath[locale] }, ...crumbs];

  return (
    <main lang={locale} className="min-h-screen bg-paper text-ink">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 pt-24 sm:pt-28">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <nav aria-label={locale === "fr" ? "Fil d'Ariane" : "Breadcrumb"}>
            <ol className="flex flex-wrap items-center gap-1 text-ink/60">
              {trail.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight aria-hidden className="h-3.5 w-3.5 text-ink/30" />}
                  {c.href && i < trail.length - 1 ? (
                    <Link href={c.href} className="hover:text-brand transition-colors">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ink">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <Link
            href={altHref}
            hrefLang={altLocale}
            lang={altLocale}
            aria-label={t.switchAria}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-1.5 font-medium text-ink/80 transition-colors hover:border-brand hover:text-brand"
          >
            <Languages aria-hidden className="h-4 w-4" />
            {t.switchLabel}
          </Link>
        </div>
      </div>

      {children}

      <Footer />
    </main>
  );
}
