import Image from "next/image";
import type { Project } from "@/lib/projects";

const covers = { travel: "bg-navy text-white [--slab:#0060D8]", health: "bg-sky-deep text-navy [--slab:#5CC8F5]", shops: "bg-swoosh text-navy [--slab:#BFDDF8]", business: "bg-blue text-white [--slab:#001848]" };

/** The project's screenshot, or a designed cover with its name and address when there is none yet. */
export function ProjectPicture({ project, sizes, eager = false, fit = "cover", className = "" }: { project: Project; sizes: string; eager?: boolean; fit?: "cover" | "contain"; className?: string }) {
  if (project.image) {
    return (
      <span className={`shot block overflow-hidden ${fit === "cover" ? "aspect-[8/5]" : "project-detail-picture bg-ice"} ${className}`}>
        <Image src={project.image} alt={`Homepage of the ${project.name} website`} sizes={sizes} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} placeholder="blur" className={fit === "cover" ? "size-full object-cover object-top" : "h-auto w-full object-contain object-top"} />
      </span>
    );
  }
  return (
    <span aria-hidden="true" className={`@container relative flex aspect-[8/5] flex-col justify-between overflow-hidden p-[7%] ${covers[project.industry]} ${className}`}>
      <span className="absolute inset-0 bg-(--slab) [clip-path:polygon(78%_0,100%_0,100%_100%,54%_100%)]" />
      <span className="relative max-w-[62%] font-head text-[clamp(1.35rem,8cqw,4rem)]/[1.08] font-semibold tracking-tight">{project.name}</span>
      <span className="relative text-[clamp(0.95rem,3.4cqw,1.4rem)]">{project.domain}</span>
    </span>
  );
}
