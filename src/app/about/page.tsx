import Image from "next/image";
import Link from "next/link";
import heart from "@/assets/projects/the-heart-clinic.jpg";
import royal from "@/assets/projects/royal-britain-airport-transfer.jpg";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactBand } from "@/components/contact-band";
import { pageMeta } from "@/lib/metadata";
import { capitalise, countries, inWords, projects } from "@/lib/projects";
import { services } from "@/lib/services";

export const metadata = pageMeta({ title: "About us, a web and digital studio in Islamabad", description: "RH Tech is based in Gulberg, Islamabad. We build websites and online shops and look after the design, video, SEO and social media around them.", path: "/about" });

const habits = [
  { title: "We ask what it is for", text: "Before colours and fonts we want to know what a visitor should do on the page. Book, buy, call or read. The design follows from that.", tone: "bg-navy text-white lg:col-span-7" },
  { title: "We write it down", text: "Pages, features and price go into a written quote, so both sides know what is being built.", tone: "bg-swoosh lg:col-span-5" },
  { title: "We say no when we should", text: "If a cheaper option would do the job, or a feature would only slow the site down, we tell you.", tone: "bg-sky lg:col-span-5" },
  { title: "We check it on a phone", text: "Most people will see your site on a small screen with a patchy signal. We design and test for them first.", tone: "bg-blue text-white lg:col-span-7" },
];

export default function About() {
  const byCountry = countries.map((c) => ({ country: c, list: projects.filter((p) => p.country === c) })).sort((a, b) => b.list.length - a.list.length);
  return (
    <>
      <section className="page-hero bg-mist"><div className="wrap grid gap-x-14 gap-y-12 pt-8 pb-[clamp(4rem,7vw,7rem)] lg:grid-cols-[1.2fr_1fr]">
        <div><Breadcrumbs trail={[{ name: "About", path: "/about" }]} /><p className="eyebrow mt-9 text-link">One team, from first idea to launch</p><h1 className="h-hero mt-4">A studio in Islamabad for businesses anywhere</h1><p className="lead mt-7 max-w-xl text-slate">RH Tech works from Gulberg, Islamabad. We build websites and online shops, and we look after what goes around them: the logo, the videos, the search rankings and the social pages.</p><div className="mt-9 flex flex-wrap gap-3.5"><Link href="/portfolio" className="btn btn-blue">See our work</Link><Link href="/contact" className="btn border-2 border-navy hover:bg-navy hover:text-white">Contact us</Link></div></div>
        <div className="about-hero-art relative pb-[22%] lg:mt-10"><span className="about-art-label absolute top-4 right-4 z-10 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy shadow-lg">Design that earns its place</span><Image src={heart} alt="The Heart Clinic website" sizes="(min-width: 64rem) 34rem, 88vw" loading="eager" placeholder="blur" className="w-[88%] rounded-card shadow-[0_24px_60px_-20px_rgb(0_24_72/.5)]" /><Image src={royal} alt="Royal Britain Airport Transfer website" sizes="(min-width: 64rem) 24rem, 62vw" loading="eager" placeholder="blur" className="absolute right-0 bottom-0 w-[62%] rounded-card shadow-[0_24px_60px_-20px_rgb(0_24_72/.6)] ring-6 ring-mist" /></div>
      </div></section>
      <section className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-2">
        <h2 className="h-section">Most agencies do one part. We do the whole run.</h2>
        <div className="flex flex-col gap-5 text-[1.2rem]/[1.6] text-slate"><p>RH Tech is an Islamabad software and digital company founded in August 2024 by Ali Ashad, with a team of 5-6.</p><p>A new website needs a designer, a developer, someone to write the pages and someone to get it found. Small businesses often end up managing four people who have never spoken to each other.</p><p>Here it is one conversation. The person who plans your pages works with the person who builds them, and the same team is still around when you need a poster, a product video or help with Google.</p><p>You can use us for one job or for all of it. There are {inWords(services.length)} services, and <Link href="/services" className="link">each has its own page</Link>.</p></div>
      </section>
      <section className="wrap pb-[clamp(4.75rem,8.5vw,8rem)]"><h2 className="h-section mb-10">How we like to work</h2><ul className="grid gap-5 lg:grid-cols-12">{habits.map((h) => <li key={h.title} className={`lift flex min-h-64 flex-col justify-between gap-10 rounded-card p-7 sm:p-9 ${h.tone}`}><h3 className="text-[clamp(1.5rem,2.4vw,2.1rem)]/[1.15] tracking-tight">{h.title}</h3><p className="max-w-lg">{h.text}</p></li>)}</ul></section>
      <section className="section bg-navy text-white"><div className="wrap">
        <div className="mb-12 max-w-3xl"><h2 className="h-section">{capitalise(inWords(countries.length))} countries so far</h2><p className="mt-5 max-w-lg text-frost">We work by message, call and shared links, so you do not have to be nearby.</p></div>
        <dl>{byCountry.map(({ country, list }) => <div key={country} className="grid gap-x-10 gap-y-3 border-t border-white/25 py-7 md:grid-cols-[1fr_1.7fr]"><dt className="font-head text-2xl font-semibold tracking-tight">{country}</dt><dd className="flex flex-wrap gap-x-6 gap-y-1">{list.map((p) => <Link key={p.slug} href={`/portfolio/${p.slug}`} className="py-1 text-frost underline decoration-swoosh/60 decoration-2 underline-offset-4 hover:text-white hover:decoration-swoosh">{p.name}</Link>)}</dd></div>)}</dl>
      </div></section>
      <ContactBand heading="Come and tell us what you are planning" text="Send a message, or ask to meet if you are in Islamabad." button="Contact us" />
    </>
  );
}
