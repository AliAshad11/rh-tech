import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactForm } from "@/components/contact-form";
import { ExternalIcon, WhatsAppIcon } from "@/components/icons";
import { pageMeta } from "@/lib/metadata";
import { services } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";

export const metadata = pageMeta({ title: "Contact RH Tech Islamabad for a Website Quote", description: `Ask RH Tech for a quote by form, WhatsApp or email. We are in ${site.area}, ${site.city}, ${site.country}.`, path: "/contact" });

export default function Contact() {
  const q = encodeURIComponent(site.mapQuery);
  return (
    <>
      <section className="page-hero bg-navy text-white"><div className="wrap grid gap-x-14 gap-y-12 pt-8 pb-[clamp(4rem,7vw,7rem)] lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Breadcrumbs trail={[{ name: "Contact", path: "/contact" }]} />
          <p className="eyebrow mt-9 text-swoosh">A clear start to a good project</p>
          <h1 className="h-hero mt-4">Tell us what you need</h1>
          <p className="lead mt-6 max-w-md text-frost">A few useful details are enough. We will reply with the right next step, not a sales script.</p>
          <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <li><a href={whatsappLink()} target="_blank" rel="noopener" className="flex items-center gap-5 rounded-card bg-swoosh p-6 text-navy transition-colors hover:bg-white"><WhatsAppIcon className="size-9 shrink-0" /><span><span className="block font-head text-xl font-semibold tracking-tight">Message us on WhatsApp</span><span className="block">{site.whatsappDisplay}</span></span></a></li>
            <li><a href={`mailto:${site.email}`} className="block rounded-card bg-[#0A2A66] p-6 transition-colors hover:bg-blue"><span className="block font-head text-xl font-semibold tracking-tight">Email us</span><span className="block wrap-anywhere">{site.email}</span></a></li>
          </ul>
        </div>
        <div className="lg:pt-10"><ContactForm heading="Tell us about your project" description="Your message goes straight to our inbox. We usually reply with a few questions or a written quote." services={services.map(({ slug, name }) => ({ slug, name }))} /></div>
      </div></section>
      <section className="wrap section">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow text-link">Find us</p><h2 className="h-section mt-2">A real place, a remote-friendly team</h2></div><p className="max-w-md text-slate">We work from Gulberg, Islamabad, and collaborate with businesses wherever they are.</p></div>
        <div className="grid items-stretch gap-6 lg:grid-cols-[0.75fr_1.5fr]">
        <div className="contact-location flex flex-col justify-between gap-10 rounded-card bg-sky p-7 sm:p-9"><div><h3 className="text-2xl tracking-tight">Visit our studio</h3><address className="mt-5 text-xl not-italic">{site.area}, {site.city}<br />{site.country}</address><p className="mt-4 text-[#2B3B5C]">Message us before you visit so somebody is there to meet you.</p></div><a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener" className="btn btn-navy self-start">Open in Google Maps <ExternalIcon /></a></div>
        <iframe title={`Map of ${site.mapQuery}`} src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="min-h-96 w-full rounded-card border-0 bg-ice lg:min-h-120" />
        </div>
      </section>
    </>
  );
}
