import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.png";
import { services } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";

const item =
  "inline-block max-w-full py-1.5 text-slate decoration-2 underline-offset-4 [overflow-wrap:anywhere] hover:text-navy hover:underline";
const heading = "mb-3 font-sans text-lg leading-7";

export function Footer() {
  return (
    <footer className="overflow-x-clip bg-ice text-[1.0625rem]">
      <div className="wrap grid min-w-0 gap-x-8 gap-y-10 pt-14 pb-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:pt-18 xl:gap-x-10">
        <div className="min-w-0 lg:col-span-3">
          <Image
            src={logo}
            alt="RH Tech"
            sizes="130px"
            className="h-16 w-auto max-w-full sm:h-18 lg:h-21"
          />
          <p className="mt-4 max-w-72 text-slate">
            A web and digital studio in {site.area}, {site.city}, {site.country}.
          </p>
        </div>

        <nav
          aria-label="Services"
          className="min-w-0 sm:col-span-2 lg:col-span-5 xl:col-span-4"
        >
          <h2 className={heading}>Services</h2>
          <ul className="grid min-w-0 grid-cols-1 gap-x-8 min-[420px]:grid-flow-col min-[420px]:grid-rows-7">
            {services.map((s) => (
              <li key={s.slug} className="min-w-0">
                <Link className={item} href={`/services/${s.slug}`}>
                  {s.navName}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="min-w-0 lg:col-span-2">
          <h2 className={heading}>Company</h2>
          <ul className="min-w-0">
            {[
              ["/portfolio", "Portfolio"],
              ["/about", "About"],
              ["/services", "All services"],
              ["/contact", "Contact"],
              [
                "https://techbehemoths.com/company/rh-tech",
                "RH Tech on TechBehemoths",
              ],
            ].map(([href, label]) => (
              <li key={href} className="min-w-0">
                {href.startsWith("http") ? (
                  <a className={item} href={href} target="_blank" rel="noopener">
                    {label}
                  </a>
                ) : (
                  <Link className={item} href={href}>
                    {label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 lg:col-span-2 xl:col-span-3">
          <h2 className={heading}>Get in touch</h2>
          <ul className="min-w-0">
            <li className="min-w-0">
              <a className={`${item} wrap-anywhere`} href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li className="min-w-0">
              <a
                className={item}
                href={whatsappLink()}
                target="_blank"
                rel="noopener"
              >
                WhatsApp {site.whatsappDisplay}
              </a>
            </li>
            <li className="min-w-0">
              <a
                className={item}
                href="https://share.google/TosSpK1eON3M3t0t0"
                target="_blank"
                rel="noopener"
              >
                Find us on Google
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="wrap pb-9 text-base text-slate">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
