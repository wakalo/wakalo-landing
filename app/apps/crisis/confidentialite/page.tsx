import type { Metadata } from "next";
import CrisisPrivacy from "@/components/apps/CrisisPrivacy";
import { crisisAlternates } from "@/lib/crisis";

export const metadata: Metadata = {
  title: "Politique de confidentialité — Crisis Drills",
  description: "Quelles données Crisis Drills utilise, pourquoi, et comment les supprimer.",
  alternates: crisisAlternates("privacy", "fr"),
  icons: { apple: "/apps/crisis/icon.png" },
};

export default function Page() {
  return <CrisisPrivacy locale="fr" />;
}
