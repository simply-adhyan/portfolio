import type { Metadata } from "next";
import Link from "next/link";
import Playground from "@/components/Playground";
import { SITE } from "@/lib/data";
export const metadata: Metadata = {
  title: "Backend Playground: Idempotency, Payment State Machine, Encryption",
  description: "Interactive simulations of idempotent payment requests, a payment lifecycle with double verification, and JSON payload encryption.",
  alternates: { canonical: "/playground" },
};
const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
  { "@type": "ListItem", position: 1, name: "Home", item: SITE }, { "@type": "ListItem", position: 2, name: "Playground", item: `${SITE}/playground` }] };
export default function Page() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mute"><ol className="flex gap-2">
        <li><Link href="/" className="hover:text-ink">Home</Link></li><li aria-hidden>/</li><li aria-current="page">Playground</li></ol></nav>
      <h1 className="text-3xl font-bold tracking-tight">Backend playground</h1>
      <p className="mt-2 max-w-prose text-mute">Client-side simulations of patterns from my payment work. Nothing here calls a real server.</p>
      <Playground />
    </main>
  );
}
