import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProjectCard } from "@/components/project-card";
import { ProjectFilter } from "@/components/project-filter";
import { pageMeta } from "@/lib/metadata";
import { capitalise, countries, industries, inWords, projects } from "@/lib/projects";

export const metadata = pageMeta({ title: "Portfolio: websites for transport, health, shops and services", description: "Websites we have worked on for airport transfer companies, clinics, shops and service businesses, with links to the live sites.", path: "/portfolio" });

export default function Portfolio() {
  const filters = [{ key: "all", label: "All", count: projects.length }, ...Object.entries(industries).map(([key, label]) => ({ key, label, count: projects.filter((p) => p.industry === key).length })).filter((f) => f.count > 0)];
  return (
    <>
      <section className="page-hero bg-navy text-white"><div className="wrap pt-8 pb-[clamp(3rem,5.5vw,5.5rem)]">
        <Breadcrumbs trail={[{ name: "Portfolio", path: "/portfolio" }]} />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-14 gap-y-6"><h1 className="font-head text-[clamp(2.4rem,6vw,5.4rem)]/[1.05] tracking-[-0.035em]">Portfolio</h1><p className="lead max-w-md text-frost">{capitalise(inWords(projects.length))} websites for transport companies, clinics, shops and service businesses in {inWords(countries.length)} countries.</p></div>
      </div></section>
      <section className="bg-mist pt-10 pb-[clamp(4.75rem,8.5vw,8rem)]"><div className="wrap">
        <ProjectFilter
          filters={filters}
          items={projects.map((p, i) => ({ slug: p.slug, industry: p.industry, card: <ProjectCard project={p} as="h2" eager={i < 3} sizes="(min-width: 64rem) 27rem, (min-width: 40rem) 48vw, 92vw" /> }))}
          after={<Link href="/contact" className="flex min-h-64 flex-col justify-between gap-10 rounded-card bg-swoosh p-7 transition-colors hover:bg-navy hover:text-white sm:p-8"><span className="font-head text-[clamp(1.5rem,2.3vw,2.1rem)]/[1.15] font-semibold tracking-tight">Your website could be next</span><span className="font-semibold underline decoration-2 underline-offset-4">Get a quote</span></Link>}
        />
      </div></section>
    </>
  );
}
