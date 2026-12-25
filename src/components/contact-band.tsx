import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export function ContactBand({ heading, text, serviceSlug, button = "Get a quote", message }: { heading: string; text: string; serviceSlug?: string; button?: string; message?: string }) {
  return (
    <section className="bg-blue text-white">
      <div className="wrap section grid items-end gap-9 lg:grid-cols-[1.5fr_1fr]">
        <div><h2 className="h-hero max-w-4xl">{heading}</h2><p className="lead mt-6 max-w-lg">{text}</p></div>
        <div className="flex flex-wrap gap-3.5 lg:justify-end">
          <Link href={serviceSlug ? `/contact?service=${serviceSlug}` : "/contact"} className="btn btn-white">{button}</Link>
          <a href={whatsappLink(message)} target="_blank" rel="noopener" className="btn btn-outline"><WhatsAppIcon /> WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}
