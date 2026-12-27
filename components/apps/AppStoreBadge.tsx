import type { Locale } from "@/lib/crisis";

const badges = {
  fr: { src: "/apps/app-store-badge-fr.svg", alt: "Télécharger dans l'App Store", width: 126.50751, soon: "Bientôt disponible" },
  en: { src: "/apps/app-store-badge-en.svg", alt: "Download on the App Store", width: 119.66407, soon: "Coming soon" },
} as const;

// Official Apple badge (from Apple's marketing tools), shown unmodified at 40px+ height
// with clear space around it, as Apple's guidelines require. While `url` is null (app not
// published yet) it is not a link and carries a "coming soon" caption next to it.
export default function AppStoreBadge({ locale, url }: { locale: Locale; url: string | null }) {
  const b = badges[locale];
  const height = 48;
  const width = Math.round((b.width / 40) * height);

  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={b.src} alt={b.alt} width={width} height={height} className="block" />
  );

  if (url) {
    return (
      <a href={url} className="inline-block p-3 -m-3">
        {img}
      </a>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <span className="inline-block">{img}</span>
      <span className="inline-flex items-center rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-paper">
        {b.soon}
      </span>
    </div>
  );
}
