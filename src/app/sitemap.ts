import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", ...services.map((s) => `/services/${s.slug}`), "/portfolio", ...projects.map((p) => `/portfolio/${p.slug}`), "/about", "/contact"];
  return paths.map((path) => ({ url: `${site.url}${path || "/"}` }));
}
