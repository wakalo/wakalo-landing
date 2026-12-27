import type { Metadata } from "next";
import LegalDoc from "@/components/calertes/LegalDoc";

export const metadata: Metadata = {
  title: "Calertes : Politique de confidentialité / Privacy policy",
  description: "Politique de confidentialité de l'application Calertes, en français et en anglais.",
  alternates: { canonical: "https://wakalo.online/calertes/confidentialite/" },
};

export default function Page() {
  return <LegalDoc file="confidentialite.html" />;
}
