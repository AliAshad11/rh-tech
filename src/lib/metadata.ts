import type { Metadata } from "next";
import { site } from "./site";

type PageMeta = { title: string; description: string; path: string; image?: { url: string; width: number; height: number; alt: string } };

const defaultImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "RH Tech. We build websites that take bookings, orders and enquiries.",
};

/** Builds the title, description, canonical and social tags for one page. */
export function pageMeta({ title, description, path, image = defaultImage }: PageMeta): Metadata {
  const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, siteName: site.name, locale: "en_GB", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}
