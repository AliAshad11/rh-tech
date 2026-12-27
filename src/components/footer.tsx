import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.png";
import { services } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";

const item = "inline-block py-1.5 text-slate decoration-2 underline-offset-4 hover:text-navy hover:underline";

export function Footer() {
  return (
    <footer className="bg-ice text-[1.0625rem]">
      <div className="wrap grid gap-x-10 gap-y-12 pt-18 pb-10 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Image src={logo} alt="RH Tech" sizes="130px" className="h-21 w-auto" />
          <p className="mt-4 max-w-72 text-slate">A web and digital studio in {site.area}, {site.city}, {site.country}.</p>
        </div>
        <nav aria-label="Services" className="sm:col-span-2 sm:row-start-2 lg:col-span-4 lg:row-start-auto">
          <h2 className="mb-2 font-sans text-lg">Services</h2>
          <ul className="gap-x-8 sm:columns-2">
            {services.map((s) => <li key={s.slug} className="break-inside-avoid"><Link className={item} href={`/services/${s.slug}`}>{s.navName}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Company" className="lg:col-span-2">
          <h2 className="mb-2 font-sans text-lg">Company</h2>
          <ul>
            {[["/portfolio", "Portfolio"], ["/about", "About"], ["/services", "All services"], ["/contact", "Contact"], ["https://techbehemoths.com/company/rh-tech", "RH Tech on TechBehemoths"]].map(([href, label]) => <li key={href}><Link className={item} href={href}>{label}</Link></li>)}
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <h2 className="mb-2 font-sans text-lg">Get in touch</h2>
          <ul>
            <li><a className={`${item} wrap-anywhere`} href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a className={item} href={whatsappLink()} target="_blank" rel="noopener">WhatsApp {site.whatsappDisplay}</a></li><li><a className={item} href="https://share.google/TosSpkKieON3M30t0" target="_blank" rel="noopener">Find us on Google</a></li>
          </ul>
        </div>
      </div>
      <p className="wrap pb-9 text-base text-slate">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
