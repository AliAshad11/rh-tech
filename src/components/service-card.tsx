import Link from "next/link";
import type { Service } from "@/lib/services";
import { Vignette } from "./vignettes";

const tones = {
  navy: "bg-navy text-white [--sub:#C6D6EC]",
  blue: "bg-blue text-white [--sub:#FFFFFF]",
  ice: "bg-ice text-navy [--sub:#41506B]",
  sky: "bg-sky text-navy [--sub:#2B3B5C]",
};

export function ServiceCard({ service, className = "", as: Heading = "h3" }: { service: Service; className?: string; as?: "h2" | "h3" }) {
  return (
    <Link href={`/services/${service.slug}`} className={`card-link lift flex flex-col overflow-hidden rounded-card pt-8 ${tones[service.tone]} ${className}`}>
      <div className="px-7 pb-7 sm:px-8">
        <Heading className="h-card">{service.name}</Heading>
        <span className="mt-2.5 block max-w-md text-[1.0625rem]/normal text-(--sub)">{service.short}</span>
      </div>
      <Vignette slug={service.slug} />
    </Link>
  );
}
