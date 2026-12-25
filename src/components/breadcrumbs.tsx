import Link from "next/link";
import { site } from "@/lib/site";
import { JsonLd } from "./json-ld";

export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...trail];
  return (
    <nav aria-label="Breadcrumb" className="text-base">
      <ol className="flex flex-wrap gap-x-2">
        {all.map((c, i) => (
          <li key={c.path} className="flex gap-x-2">
            {i < all.length - 1 ? <><Link href={c.path} className="py-1 underline underline-offset-4 hover:no-underline">{c.name}</Link><span aria-hidden="true" className="py-1">/</span></> : <span aria-current="page" className="py-1">{c.name}</span>}
          </li>
        ))}
      </ol>
      <JsonLd data={{ "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${site.url}${c.path}` })) }} />
    </nav>
  );
}
