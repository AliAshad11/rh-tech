import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactBand } from "@/components/contact-band";
import { ExternalIcon } from "@/components/icons";
import { ProjectCard } from "@/components/project-card";
import { ProjectPicture } from "@/components/project-picture";
import { pageMeta } from "@/lib/metadata";
import { getProject, industries, projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">) {
  const p = getProject((await params).slug);
  if (!p) return {};
  return pageMeta({
    title: `${p.name}: ${p.platform === "Custom website" ? "custom website" : `${p.platform} website`}`,
    description: `${p.summary} See what the site includes and visit it live.`,
    path: `/portfolio/${p.slug}`,
    image: p.image ? { url: `${site.url}${p.image.src}`, width: p.image.width, height: p.image.height, alt: `Homepage of the ${p.name} website` } : undefined,
  });
}

export default async function ProjectPage({ params }: PageProps<"/portfolio/[slug]">) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const at = projects.indexOf(p);
  const more = [...projects.filter((x) => x !== p && x.industry === p.industry), ...projects.slice(at + 1), ...projects.slice(0, at)].filter((x, i, a) => x !== p && a.indexOf(x) === i).slice(0, 3);
  const facts = [["Type", p.platform], ["Industry", industries[p.industry]], ["Location", p.location]];
  return (
    <>
      <section className={`page-hero relative isolate overflow-hidden bg-navy text-white ${p.image ? "pb-[clamp(6rem,14vw,14rem)]" : "pb-10"}`}>
        {p.image ? null : <div aria-hidden="true" className="absolute inset-0 -z-10 bg-blue [clip-path:polygon(72%_0,100%_0,100%_100%,56%_100%)] max-lg:hidden" />}
        <div className="wrap pt-8">
        <Breadcrumbs trail={[{ name: "Portfolio", path: "/portfolio" }, { name: p.name, path: `/portfolio/${p.slug}` }]} />
        <div className="mt-9 grid items-end gap-x-14 gap-y-8 pb-12 lg:grid-cols-[1.4fr_1fr]"><h1 className="h-hero">{p.name}</h1><div><p className="lead text-frost">{p.summary}</p><a href={`https://${p.domain}/`} target="_blank" rel="noopener" className="btn btn-swoosh mt-7 wrap-anywhere">Visit {p.domain} <ExternalIcon /></a></div></div>
      </div></section>
      {p.image ? <div className="project-showcase wrap -mt-[clamp(5rem,12vw,12rem)]">
        <ViewTransition name={`project-${p.slug}`} share="morph" default="none"><div className="overflow-hidden rounded-card shadow-[0_30px_70px_-24px_rgb(0_24_72/.45)] ring-1 ring-navy/10"><ProjectPicture project={p} sizes="(min-width: 82.5rem) 75rem, 92vw" fit="contain" eager /></div></ViewTransition>
      </div> : null}
      <section className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-[18rem_1fr]">
        <dl className="flex flex-wrap gap-x-12 gap-y-6 lg:flex-col">{facts.map(([k, v]) => <div key={k}><dt className="text-slate">{k}</dt><dd className="mt-0.5 font-semibold">{v}</dd></div>)}</dl>
        <div>
          <p className="max-w-3xl text-[clamp(1.3rem,2vw,1.75rem)]/[1.45]">{p.detail}</p>
          <h2 className="mt-14 mb-6 text-3xl tracking-tight">On the site</h2>
          <ul className="grid gap-x-12 md:grid-cols-2">{p.features.map((f) => <li key={f} className="grid grid-cols-[0.8rem_1fr] gap-4 border-t border-line py-5 before:mt-2.5 before:h-2.5 before:-skew-x-12 before:bg-blue">{f}</li>)}</ul>
        </div>
      </section>
      <section className="section bg-mist"><div className="wrap">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-5"><h2 className="h-section">More projects</h2><Link href="/portfolio" className="btn btn-blue">See all projects</Link></div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{more.map((x, i) => <ProjectCard key={x.slug} project={x} className={i === 2 ? "md:max-lg:hidden" : ""} sizes="(min-width: 64rem) 27rem, (min-width: 48rem) 48vw, 92vw" />)}</div>
      </div></section>
      <ContactBand heading="Want something like this?" text="Tell us what your business does and what the site has to do." message={`Hi RH Tech, I saw the ${p.name} project and would like something similar.`} />
    </>
  );
}
