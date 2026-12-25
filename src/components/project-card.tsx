import Link from "next/link";
import { ViewTransition } from "react";
import type { Project } from "@/lib/projects";
import { ProjectPicture } from "./project-picture";

export function ProjectCard({ project, sizes, className = "", as: Heading = "h3", eager }: { project: Project; sizes: string; className?: string; as?: "h2" | "h3"; eager?: boolean }) {
  return (
    <Link href={`/portfolio/${project.slug}`} className={`card-link flex h-full flex-col overflow-hidden rounded-card bg-white text-navy ${className}`}>
      <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
        <span className="block overflow-hidden"><ProjectPicture project={project} sizes={sizes} eager={eager} className={eager ? "" : "reveal"} /></span>
      </ViewTransition>
      <div className="flex min-h-52 flex-1 flex-col px-6 pt-6 pb-7 sm:px-7">
        <Heading className="h-card">{project.name}</Heading>
        <span className="mt-2 block text-[1.0625rem]/normal text-slate">{project.summary}</span>
        <span className="mt-auto block pt-4 text-base font-semibold text-link">{project.platform}, {project.location}</span>
      </div>
    </Link>
  );
}
