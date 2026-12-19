import type { Metadata } from "next";
import CrisisSupport from "@/components/apps/CrisisSupport";
import { crisisAlternates } from "@/lib/crisis";

export const metadata: Metadata = {
  title: "Support — Crisis Drills",
  description: "Frequently asked questions and contact for the Crisis Drills app.",
  alternates: crisisAlternates("support", "en"),
  icons: { apple: "/apps/crisis/icon.png" },
};

export default function Page() {
  return <CrisisSupport locale="en" />;
}
