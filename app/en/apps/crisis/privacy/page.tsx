import type { Metadata } from "next";
import CrisisPrivacy from "@/components/apps/CrisisPrivacy";
import { crisisAlternates } from "@/lib/crisis";

export const metadata: Metadata = {
  title: "Privacy Policy — Crisis Drills",
  description: "What data Crisis Drills uses, why, and how to delete it.",
  alternates: crisisAlternates("privacy", "en"),
  icons: { apple: "/apps/crisis/icon.png" },
};

export default function Page() {
  return <CrisisPrivacy locale="en" />;
}
