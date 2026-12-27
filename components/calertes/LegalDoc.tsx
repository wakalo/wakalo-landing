import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import Footer from "@/components/Footer";

// The Calertes legal texts are kept verbatim in content/calertes/*.html (copied from the app's
// docs/legal). At build time we keep what is inside <main> (the Français / English nav and the
// two <article lang="fr|en">) and drop the source page's own <head> and colours: the site's
// styles apply instead (.legal-doc in globals.css). Static HTML, readable without JS.
function readDoc(file: string): string {
  const html = fs.readFileSync(path.join(process.cwd(), "content", "calertes", file), "utf8");
  const main = html.match(/<main>([\s\S]*)<\/main>/);
  if (!main) throw new Error(`content/calertes/${file}: no <main> element`);
  // Wrap the plain-text email addresses in mailto links; the visible text stays the same.
  // (The source texts contain no other links or attributes holding an address.)
  return main[1].replace(/[\w.+-]+@wakalo\.online/g, (email) => `<a href="mailto:${email}">${email}</a>`);
}

export default function LegalDoc({ file }: { file: string }) {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 pt-24 sm:pt-28">
        <Link href="/calertes/" className="inline-flex items-center gap-1 text-sm text-ink/60 hover:text-brand transition-colors">
          <ChevronLeft aria-hidden className="h-4 w-4" />
          Calertes
        </Link>
      </div>
      <div
        className="legal-doc max-w-3xl mx-auto px-6 sm:px-8 pt-6 pb-16 sm:pb-24"
        dangerouslySetInnerHTML={{ __html: readDoc(file) }}
      />
      <Footer hideContact />
    </main>
  );
}
