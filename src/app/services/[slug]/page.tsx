import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactBand } from "@/components/contact-band";
import { Faq } from "@/components/faq";
import { WhatsAppIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Stairs, StepList } from "@/components/process";
import { ProjectCard } from "@/components/project-card";
import { ServiceFeature } from "@/components/service-feature";
import { Vignette } from "@/components/vignettes";
import { pageMeta } from "@/lib/metadata";
import { getProject } from "@/lib/projects";
import { getService, type Service, services } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  return service ? pageMeta({ title: service.metaTitle, description: service.metaDescription, path: `/services/${service.slug}` }) : {};
}

const tones = { navy: "bg-navy text-white", blue: "bg-blue text-white", ice: "bg-mist text-navy", sky: "bg-sky text-navy" };
const isDark = (s: Service) => s.tone === "navy" || s.tone === "blue";

function QuoteButtons({ service }: { service: Service }) {
  const dark = isDark(service);
  return (
    <div className="mt-9 flex flex-wrap gap-3.5">
      <Link href={`/contact?service=${service.slug}`} className={`btn ${dark ? "btn-swoosh" : "btn-blue"}`}>Get a quote</Link>
      <a href={whatsappLink(`Hi RH Tech, I would like to ask about ${service.name}.`)} target="_blank" rel="noopener" className={`btn ${dark ? "btn-outline" : "border-2 border-navy hover:bg-navy hover:text-white"}`}><WhatsAppIcon /> WhatsApp us</a>
    </div>
  );
}

const Trail = ({ service }: { service: Service }) => <Breadcrumbs trail={[{ name: "Services", path: "/services" }, { name: service.navName, path: `/services/${service.slug}` }]} />;

/** Text beside a tall illustration, then a two-column list and the climbing steps. */
function Split({ service }: { service: Service }) {
  return (
    <>
      <section className={`page-hero ${tones[service.tone]}`}>
        <div className="wrap grid gap-x-12 gap-y-12 pt-8 lg:grid-cols-[1.05fr_1fr]">
          <div className="lg:pb-24"><Trail service={service} /><h1 className="h-hero mt-9">{service.heading}</h1><p className="lead mt-7 max-w-xl">{service.intro}</p><QuoteButtons service={service} /></div>
          <div className="flex lg:pt-16"><Vignette slug={service.slug} /></div>
        </div>
      </section>
      <section className="wrap section">
        <h2 className="h-section mb-10">{service.includesHeading}</h2>
        <dl className="grid gap-x-14 md:grid-cols-2">{service.includes.map((i) => <div key={i.title} className="border-t-2 border-navy py-7"><dt className="font-head text-xl font-semibold tracking-tight">{i.title}</dt><dd className="mt-2 max-w-lg text-slate">{i.text}</dd></div>)}</dl>
      </section>
      <ServiceFeature slug={service.slug} />
      <Stairs heading={service.processHeading} steps={service.process} />
    </>
  );
}

/** A wide opening with the illustration in a framed panel, then uneven cards and numbered steps. */
function Band({ service }: { service: Service }) {
  const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-7", "lg:col-span-5"];
  const fills = ["bg-sky", "bg-ice", "bg-ice", "bg-sky-deep", "bg-ice", "bg-sky"];
  return (
    <>
      <section className={`page-hero ${tones[service.tone]}`}>
        <div className="wrap pt-8 pb-20 sm:pb-24 lg:pb-28"><Trail service={service} /><div className="mt-9 grid items-start gap-x-14 gap-y-8 lg:grid-cols-[1.25fr_0.9fr]"><h1 className="h-hero">{service.heading}</h1><div><p className="lead">{service.intro}</p><QuoteButtons service={service} /></div></div></div>
      </section>
      <div className="relative z-10 wrap -mt-12 sm:-mt-16 lg:-mt-20">
        <div className={`service-art-frame mx-auto flex max-w-4xl overflow-hidden rounded-card pt-8 shadow-[0_30px_70px_-24px_rgb(0_24_72/.45)] ring-1 ring-navy/10 sm:pt-10 ${service.tone === "navy" ? "bg-[#1A4690]" : service.tone === "blue" ? "bg-sky" : service.tone === "ice" ? "bg-sky-deep" : "bg-navy"}`}><Vignette slug={service.slug} /></div>
      </div>
      <section className="wrap section">
        <h2 className="h-section mb-10">{service.includesHeading}</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">{service.includes.map((i, n) => <li key={i.title} className={`lift rounded-card p-7 sm:p-9 ${spans[n]} ${fills[n]}`}><h3 className="h-card">{i.title}</h3><p className="mt-3 max-w-md text-[#2B3B5C]">{i.text}</p></li>)}</ul>
      </section>
      <ServiceFeature slug={service.slug} />
      <section className="wrap section grid gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.35fr]"><h2 className="h-section lg:sticky lg:top-32 lg:self-start">{service.processHeading}</h2><StepList steps={service.process} /></section>
    </>
  );
}

/** A summary that stays in view on the left while the details scroll past on the right. */
function Side({ service }: { service: Service }) {
  return (
    <>
      <section className={`page-hero ${tones[service.tone]}`}><div className="wrap pt-8 pb-14 lg:pb-20"><Trail service={service} /><h1 className="h-hero mt-9 max-w-5xl">{service.heading}</h1><p className="lead mt-7 max-w-2xl">{service.intro}</p></div></section>
      <section className="wrap section grid gap-x-16 gap-y-14 lg:grid-cols-[25rem_1fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-card bg-navy pt-8 text-white"><div className="px-7 pb-7"><p className="h-card font-head font-semibold">Ask for a quote</p><p className="mt-2.5 text-frost">Tell us what you have now and what you want to change.</p><div className="mt-6 flex flex-col gap-3"><Link href={`/contact?service=${service.slug}`} className="btn btn-swoosh">Get a quote</Link><a href={whatsappLink(`Hi RH Tech, I would like to ask about ${service.name}.`)} target="_blank" rel="noopener" className="btn btn-outline"><WhatsAppIcon /> WhatsApp us</a></div></div><div className="bg-sky pt-5"><Vignette slug={service.slug} /></div></div>
        </aside>
        <div>
          <h2 className="h-section mb-8">{service.includesHeading}</h2>
          <dl>{service.includes.map((i) => <div key={i.title} className="grid gap-x-8 gap-y-1.5 border-t border-line py-6.5 sm:grid-cols-[1fr_1.4fr]"><dt className="font-head text-xl/snug font-semibold tracking-tight">{i.title}</dt><dd className="text-slate">{i.text}</dd></div>)}</dl>
          <h2 className="h-section mt-18 mb-9">{service.processHeading}</h2>
          <StepList steps={service.process} />
        </div>
      </section>
      <ServiceFeature slug={service.slug} />
    </>
  );
}

const layouts = { split: Split, band: Band, side: Side };

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const Layout = layouts[service.layout];
  const related = service.related.map(getProject).filter((p) => p !== undefined);
  const at = services.indexOf(service);
  const next = services[(at + 1) % services.length];
  return (
    <>
      <Layout service={service} />
      {related.length > 0 && (
        <section className="section bg-mist"><div className="wrap">
          <h2 className="h-section mb-10">{related.length > 1 ? "Projects like this" : "A project like this"}</h2>
          <div className={`grid gap-6 ${related.length === 1 ? "max-w-3xl" : related.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"}`}>{related.map((p) => <ProjectCard key={p.slug} project={p} sizes="(min-width: 64rem) 34rem, 100vw" />)}</div>
        </div></section>
      )}
      <section className="wrap section grid gap-x-5 gap-y-9 lg:grid-cols-12">
        <div className="lg:col-span-4"><h2 className="h-section">Questions about {service.slug === "seo" ? "SEO" : "this service"}</h2><p className="mt-6 text-slate">Next service: <Link href={`/services/${next.slug}`} className="link">{next.name}</Link></p></div>
        <div className="lg:col-span-8"><Faq items={service.faqs} tone="ice" /></div>
      </section>
      <ContactBand heading="Tell us about your project" text="We will read it and send you a written quote before any work starts." serviceSlug={service.slug} message={`Hi RH Tech, I would like to ask about ${service.name}.`} />
      <JsonLd data={{ "@type": "Service", name: service.name, description: service.metaDescription, url: `${site.url}/services/${service.slug}`, provider: { "@id": `${site.url}/#business` } }} />
    </>
  );
}
