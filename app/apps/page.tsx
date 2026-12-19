import type { Metadata } from "next";
import AppsIndex from "@/components/apps/AppsIndex";
import { SITE_URL } from "@/lib/crisis";

export const metadata: Metadata = {
  title: "Applications mobiles — Wakalo Corp",
  description: "Les applications mobiles conçues par Wakalo Corp, dont Crisis Drills sur iPhone.",
  alternates: { canonical: `${SITE_URL}/apps/`, languages: { fr: `${SITE_URL}/apps/`, en: `${SITE_URL}/en/apps/` } },
};

export default function Page() {
  return <AppsIndex locale="fr" />;
}
