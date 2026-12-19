import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { marked } from "marked";
import AppsShell from "./AppsShell";
import { crisisCopy, crisisPaths, type Locale } from "@/lib/crisis";

// The policy text lives verbatim in content/crisis/privacy.<locale>.md and is converted
// at build time (static export): the page is plain HTML, no JS needed to read it.
function renderPolicy(locale: Locale): string {
  const md = fs.readFileSync(path.join(process.cwd(), "content", "crisis", `privacy.${locale}.md`), "utf8");
  const html = marked.parse(md, { gfm: true, breaks: true, async: false });
  // Make the placeholders still to be filled in stand out, without changing their text.
  return html.replace(/\[(À COMPLÉTER|À VÉRIFIER|TO COMPLETE|TO CHECK)([^\]]*)\]/g, '<mark class="todo">[$1$2]</mark>');
}

export default function CrisisPrivacy({ locale }: { locale: Locale }) {
  const t = crisisCopy[locale];
  const other: Locale = locale === "fr" ? "en" : "fr";
  const paths = crisisPaths[locale];

  return (
    <AppsShell
      locale={locale}
      altHref={crisisPaths[other].privacy}
      crumbs={[{ label: t.backToApp, href: paths.home }, { label: t.privacyTitle }]}
    >
      <article
        className="policy max-w-4xl mx-auto px-6 pt-10 pb-12 sm:px-8 sm:pt-14"
        dangerouslySetInnerHTML={{ __html: renderPolicy(locale) }}
      />
      <div className="max-w-4xl mx-auto px-6 pb-16 sm:px-8 sm:pb-24">
        <Link href={paths.support} className="group inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
          {t.supportLink}
          <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </AppsShell>
  );
}
