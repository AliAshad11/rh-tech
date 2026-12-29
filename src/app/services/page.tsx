import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactBand } from "@/components/contact-band";
import { ServiceCard } from "@/components/service-card";
import { pageMeta } from "@/lib/metadata";
import { getService } from "@/lib/services";

export const metadata = pageMeta({ title: "Services | Website Development Agency in Islamabad", description: "Thirteen services from one team: custom websites, WordPress, mobile apps, Shopify, e-commerce, UI/UX, graphic design, video, SEO, social media, AI automation, AI chatbots and business process automation. By RH Tech in Islamabad.", path: "/services" });

const groups = [
  { id: "websites", title: "Get online", text: "You need a site, or the one you have is holding you back.", slugs: ["custom-website-development", "wordpress-squarespace-wix-development", "mobile-app-development"], cols: "lg:grid-cols-[1.35fr_1fr]" },
  { id: "selling", title: "Sell online", text: "You want orders to come in without a phone call for each one.", slugs: ["shopify-stores", "ecommerce-solutions"], cols: "lg:grid-cols-[1.15fr_1fr]" },
  { id: "design", title: "Look right", text: "You want people to recognise you and find their way around.", slugs: ["ui-ux-design", "graphic-design", "video-editing"], cols: "lg:grid-cols-3" },
  { id: "growth", title: "Get found and save time", text: "The site is live. Now it needs visitors and fewer manual jobs.", slugs: ["seo", "social-media-management", "ai-automation", "ai-chatbot-development", "business-process-automation"], cols: "lg:grid-cols-[1.5fr_1fr_1fr]" },
];

export default function Services() {
  return (
    <>
      <section className="page-hero bg-navy text-white"><div className="wrap pt-8 pb-[clamp(3.5rem,6vw,6rem)]">
        <Breadcrumbs trail={[{ name: "Services", path: "/services" }]} />
        <div className="mt-9 grid items-end gap-x-14 gap-y-7 lg:grid-cols-[1.5fr_1fr]"><h1 className="h-hero">Start with what you want to happen</h1><p className="lead text-frost">You do not need to know the name of the service. Find the line that sounds like you and go from there.</p></div>
        <nav aria-label="On this page" className="mt-11 flex flex-wrap gap-3">{groups.map((g) => <Link key={g.id} href={`#${g.id}`} className="btn btn-outline px-5!">{g.title}</Link>)}</nav>
      </div></section>
      {groups.map((g, i) => (
        <section key={g.id} id={g.id} className={`section ${i % 2 ? "bg-mist" : ""}`}><div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-14 gap-y-4"><h2 className="h-section">{g.title}</h2><p className="max-w-sm text-slate">{g.text}</p></div>
          <div className={`grid gap-5 sm:max-lg:grid-cols-2 ${g.cols}`}>{g.slugs.map((s) => <ServiceCard key={s} service={getService(s)!} className="lg:min-h-105" />)}</div>
        </div></section>
      ))}
      <ContactBand heading="Not sure which one you need?" text="Describe the problem in your own words. We will tell you which service fits, or that you do not need one." button="Describe your problem" />
    </>
  );
}
