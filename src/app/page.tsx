import Image from "next/image";
import Link from "next/link";
import hero from "@/assets/hero.jpg";
import a1 from "@/assets/projects/a1-airport-cars.jpg";
import gatwick from "@/assets/projects/taxi-from-gatwick.jpg";
import { ContactForm } from "@/components/contact-form";
import { Faq } from "@/components/faq";
import { WhatsAppIcon } from "@/components/icons";
import { Stairs } from "@/components/process";
import { ProjectCard } from "@/components/project-card";
import { ServiceCard } from "@/components/service-card";
import { pageMeta } from "@/lib/metadata";
import { capitalise, featuredProjects, inWords, travelCount } from "@/lib/projects";
import { getService, serviceGroups, services } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";

export const metadata = {   ...pageMeta({
  title: "RH Tech | Software Company in Islamabad",
  description: "RH Tech, based in Gulberg Greens, Islamabad, offers custom website development, WordPress, Squarespace and Wix development, Shopify stores, e-commerce solutions, mobile app development for Android and iOS, UI/UX design, graphic design, video editing, SEO, social media management, AI chatbot development, generative AI, AI automation and business process automation.",
  path: "/", }), 
  openGraph: { title: "RH Tech | Software Company in Islamabad", description: "Websites, Shopify stores, mobile apps, AI chatbots and automation by RH Tech, located in Gulberg Greens, Islamabad. WhatsApp +92 315 8278337", url: "/", siteName: "RH Tech", locale: "en_GB", type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "RH Tech, software company in Islamabad" }] }, twitter: { card: "summary_large_image", title: "RH Tech | Software Company in Islamabad", description: "Websites, Shopify stores, mobile apps, AI chatbots and automation by RH Tech, located in Gulberg Greens, Islamabad. WhatsApp +92 315 8278337", images: ["/og.jpg"] },
};

const grid: [string, string][] = [
  ["custom-website-development", "lg:col-span-7"], ["shopify-stores", "lg:col-span-5"],
  ["wordpress-squarespace-wix-development", "lg:col-span-4"], ["ecommerce-solutions", "lg:col-span-4"], ["ui-ux-design", "lg:col-span-4"],
  ["graphic-design", "lg:col-span-5"], ["seo", "lg:col-span-7"],
  ["video-editing", "lg:col-span-4"], ["social-media-management", "lg:col-span-4"], ["ai-automation", "lg:col-span-4"], ["mobile-app-development", "lg:col-span-4"], ["ai-chatbot-development", "lg:col-span-4"], ["business-process-automation", "sm:col-span-2 lg:col-span-4"],
];

const steps = [
  { title: "Talk", text: "You tell us what the business does and what the site has to do." },
  { title: "Plan", text: "We list the pages and features and send a written quote." },
  { title: "Design", text: "You see the look first and ask for changes before we code." },
  { title: "Build", text: "We build it, then test it on phones, tablets and desktops." },
  { title: "Launch", text: "We connect your domain, put it live and show you how to use it." },
];

const faqs = [
  { q: "How much does a website cost?", a: "It depends on the number of pages and what the site has to do. Tell us what you need and we will send a written quote before any work starts." },
  { q: "Should I choose WordPress, Shopify or a custom build?", a: "If you mainly sell products, start with Shopify. If you want to edit pages and publish articles yourself, WordPress suits you. If you need something specific, such as a fare calculator, a custom build is usually the better fit." },
  { q: "Do you work with businesses outside Pakistan?", a: "Yes. Most of the projects in our portfolio are for businesses in the UK. Others are in Ireland, the USA and Cameroon." },
  { q: "Can you improve a website I already have?", a: "Yes. Send us the link and tell us what bothers you about it. We will say whether it needs a few fixes or a rebuild." },
  { q: "What do you need from me to start?", a: "Your logo, any photos you own and a short description of what you do. If you have none of these yet, tell us and we will plan around it." },
];

export default function Home() {
  return (
    <>
      <section className="home-hero relative isolate overflow-hidden bg-navy text-white">
        <Image src={hero} alt="" fill preload fetchPriority="high" sizes="100vw" className="hero-art -z-20 object-cover object-[78%_center]" />
        <div className="absolute inset-0 -z-10 max-sm:bg-[rgb(0_18_60/.8)] sm:max-lg:bg-[linear-gradient(90deg,rgb(0_18_60/.88)_35%,rgb(0_18_60/.4)_85%)] lg:hidden" />
        <div className="wrap pt-[clamp(4rem,8vw,7.4rem)] pb-[clamp(3rem,5vw,5rem)]">
          <p className="hero-kicker mb-5">Web design, development and digital growth</p>
          <h1 className="h-hero max-w-[45rem]">Make your website the easiest next step</h1>
          <p className="lead mt-7 max-w-[30rem] text-frost">RH Tech is a software company located in Gulberg Greens, Islamabad. We build custom websites, Shopify and WordPress stores, Android and iOS mobile apps, AI chatbots, AI automation and business process automation that help people book, buy and get in touch.</p>
          <div className="mt-9 flex flex-wrap gap-3.5"><Link href="/contact" className="btn btn-swoosh">Get a quote</Link><Link href="/portfolio" className="btn btn-outline">See our work</Link></div>
          <ul className="mt-[clamp(3.5rem,7vw,6.5rem)] grid gap-3 md:grid-cols-3">
            {serviceGroups.map((g) => (
              <li key={g.href} className="grid"><Link href={g.href} className="rounded-card bg-white px-7 py-6 text-navy transition-colors duration-200 hover:bg-swoosh"><span className="block font-head text-xl/tight font-semibold tracking-tight">{g.title}</span><span className="mt-1.5 block text-[1.0625rem]">{g.text}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section pb-0!">
        <div className="mb-11 flex flex-wrap items-end justify-between gap-x-15 gap-y-5"><h2 className="h-section max-w-3xl">Everything your business needs online</h2><p className="max-w-80 text-slate">Take one service or several. Each has its own page with what is included and how it works.</p></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {grid.map(([slug, span]) => <ServiceCard key={slug} service={getService(slug)!} className={`lg:min-h-100 ${span}`} />)}
        </div>
      </section>

      <section className="section mt-[clamp(4.75rem,8.5vw,8rem)] bg-mist">
        <div className="wrap">
          <div className="mb-11 flex flex-wrap items-center justify-between gap-5"><h2 className="h-section">Selected work</h2><Link href="/portfolio" className="btn btn-blue">See all projects</Link></div>
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:gap-7">
            {featuredProjects.map((p) => <ProjectCard key={p.slug} project={p} sizes="(min-width: 64rem) 38rem, (min-width: 48rem) 46vw, 100vw" />)}
          </div>
        </div>
      </section>

      <Stairs heading="How a project runs" text="Five steps. You approve the plan and the design before we build anything." steps={steps} />

      <section className="wrap section">
        <h2 className="h-section mb-11">Why RH Tech</h2>
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lift flex flex-col overflow-hidden rounded-card bg-blue pt-9 pl-7 text-white sm:pl-9 lg:col-span-7">
            <h3 className="max-w-xl pr-7 text-[clamp(1.4rem,2.2vw,2rem)]/[1.18] tracking-tight">You can check the work yourself</h3>
            <p className="mt-3.5 mb-8 max-w-lg pr-7">Project pages link to the real websites. Open one on your phone, try the forms and see how it feels.</p>
            <Image src={gatwick} alt="Taxi From Gatwick website with its quote form" sizes="(min-width: 64rem) 42rem, 90vw" placeholder="blur" className="mt-auto ml-auto aspect-[2/1] w-[92%] rounded-tl-2xl border-t-10 border-l-10 border-navy object-cover object-top" />
          </div>
          <div className="lift flex flex-col rounded-card bg-sky p-7 sm:p-9 lg:col-span-5">
            <h3 className="text-[clamp(1.4rem,2.2vw,2rem)]/[1.18] tracking-tight">One team does the lot</h3>
            <p className="mt-3.5 mb-8 text-[#2B3B5C]">You do not have to find a developer, a designer and a marketer and get them talking to each other.</p>
            <ul className="mt-auto flex flex-wrap gap-2">
              {services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="block rounded-btn bg-white px-4 py-2.5 text-base transition-colors hover:bg-navy hover:text-white">{s.navName}</Link></li>)}
            </ul>
          </div>
          <div className="lift flex flex-col items-start rounded-card bg-navy p-7 text-white sm:p-9 lg:col-span-5">
            <h3 className="text-[clamp(1.4rem,2.2vw,2rem)]/[1.18] tracking-tight">You can reach us on WhatsApp</h3>
            <p className="mt-3.5 text-frost">Send a message or a voice note whenever it suits you. It helps to include:</p>
            <ul className="mt-4 mb-8 flex flex-col gap-2 text-frost">
              {["What your business does", "The link to your current site, if you have one", "What you want customers to be able to do"].map((t) => <li key={t} className="grid grid-cols-[0.75rem_1fr] gap-3.5 before:mt-2.5 before:h-2.5 before:-skew-x-12 before:bg-swoosh">{t}</li>)}
            </ul>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-swoosh mt-auto"><WhatsAppIcon /> Message us on WhatsApp</a>
          </div>
          <div className="lift grid overflow-hidden rounded-card bg-ice sm:grid-cols-2 lg:col-span-7">
            <div className="p-7 sm:p-9"><h3 className="text-[clamp(1.4rem,2.2vw,2rem)]/[1.18] tracking-tight">We know booking sites well</h3><p className="mt-3.5 text-slate">{capitalise(inWords(travelCount))} of our projects are for airport transfer and chauffeur companies. Fare forms, route pages and fleet pages are familiar ground.</p></div>
            <Image src={a1} alt="A1 Airport Cars website with its instant quote form" sizes="(min-width: 64rem) 30rem, 90vw" placeholder="blur" className="h-full min-h-72 w-full object-cover object-[20%_top]" />
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap grid gap-x-5 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4"><h2 className="h-section">Common questions</h2><p className="mt-5 mb-7 text-slate">Not here? Ask us directly.</p><a href={whatsappLink("Hi RH Tech, I have a question.")} target="_blank" rel="noopener" className="btn btn-navy">Ask a question</a></div>
          <div className="lg:col-span-8"><Faq items={faqs} /></div>
        </div>
      </section>

      <section id="contact" className="section bg-blue text-white">
        <div className="wrap grid items-center gap-x-10 gap-y-11 lg:grid-cols-2">
          <div><h2 className="h-hero">Tell us what your website needs to do</h2><p className="lead mt-6 max-w-md">A few lines is enough: what the business does, what you have now and what you want to change.</p><a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-outline mt-8"><WhatsAppIcon /> Message us on WhatsApp</a></div>
          <ContactForm services={services.map(({ slug, name }) => ({ slug, name }))} />
        </div>
      </section>
    </>
  );
}
