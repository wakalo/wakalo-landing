import { CRISIS_APP_STORE_URL, crisisCopy, type Locale } from "@/lib/crisis";

// Official Apple badge (from Apple's marketing tools), shown unmodified at 40px+ height
// with clear space around it, as Apple's guidelines require. Until the app is published
// it is not a link and carries a "coming soon" caption next to it.
export default function AppStoreBadge({ locale }: { locale: Locale }) {
  const t = crisisCopy[locale];
  const height = 48;
  const width = Math.round((t.badgeWidth / 40) * height);

  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={t.badgeSrc} alt={t.badgeAlt} width={width} height={height} className="block" />
  );

  if (CRISIS_APP_STORE_URL) {
    return (
      <a href={CRISIS_APP_STORE_URL} className="inline-block p-3 -m-3">
        {img}
      </a>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <span className="inline-block">{img}</span>
      <span className="inline-flex items-center rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-paper">
        {t.comingSoon}
      </span>
    </div>
  );
}
