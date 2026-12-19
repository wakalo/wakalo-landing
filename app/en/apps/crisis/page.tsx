import type { Metadata } from "next";
import CrisisHome from "@/components/apps/CrisisHome";
import { crisisAlternates } from "@/lib/crisis";

export const metadata: Metadata = {
  title: "Crisis Drills — Practice handling crises",
  description: "A single-player crisis-management training game for iPhone: realistic scenarios in 14 domains, choices under pressure and their consequences.",
  alternates: crisisAlternates("home", "en"),
  icons: { apple: "/apps/crisis/icon.png" },
};

export default function Page() {
  return <CrisisHome locale="en" />;
}
