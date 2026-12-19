import type { Metadata } from "next";
import AppsIndex from "@/components/apps/AppsIndex";
import { SITE_URL } from "@/lib/crisis";

export const metadata: Metadata = {
  title: "Mobile apps — Wakalo Corp",
  description: "Mobile apps designed by Wakalo Corp, including Crisis Drills for iPhone.",
  alternates: { canonical: `${SITE_URL}/en/apps/`, languages: { fr: `${SITE_URL}/apps/`, en: `${SITE_URL}/en/apps/` } },
};

export default function Page() {
  return <AppsIndex locale="en" />;
}
