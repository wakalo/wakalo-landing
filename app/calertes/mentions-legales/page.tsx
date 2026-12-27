import type { Metadata } from "next";
import LegalDoc from "@/components/calertes/LegalDoc";

export const metadata: Metadata = {
  title: "Calertes : Mentions légales / Legal notice",
  description: "Mentions légales de l'application Calertes, en français et en anglais.",
  alternates: { canonical: "https://wakalo.online/calertes/mentions-legales/" },
};

export default function Page() {
  return <LegalDoc file="mentions-legales.html" />;
}
