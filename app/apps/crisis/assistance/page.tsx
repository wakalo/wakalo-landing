import type { Metadata } from "next";
import CrisisSupport from "@/components/apps/CrisisSupport";
import { crisisAlternates } from "@/lib/crisis";

export const metadata: Metadata = {
  title: "Assistance — Crisis Drills",
  description: "Questions fréquentes et contact pour l'app Crisis Drills.",
  alternates: crisisAlternates("support", "fr"),
  icons: { apple: "/apps/crisis/icon.png" },
};

export default function Page() {
  return <CrisisSupport locale="fr" />;
}
