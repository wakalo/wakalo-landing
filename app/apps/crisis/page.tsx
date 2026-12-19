import type { Metadata } from "next";
import CrisisHome from "@/components/apps/CrisisHome";
import { crisisAlternates } from "@/lib/crisis";

export const metadata: Metadata = {
  title: "Crisis Drills — Entraînez-vous à gérer des crises",
  description: "Jeu solo d'entraînement à la gestion de crise sur iPhone : des scénarios réalistes dans 14 domaines, des choix sous pression et leurs conséquences.",
  alternates: crisisAlternates("home", "fr"),
  icons: { apple: "/apps/crisis/icon.png" },
};

export default function Page() {
  return <CrisisHome locale="fr" />;
}
