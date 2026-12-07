import Image from "next/image";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import ChipContainer from "@/components/ui/chip-container";
import { ExperienceInterface } from "@/config/experience";

interface ProjectCardProps {
  project: ExperienceInterface;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/experience/${project.id}`}
      className="card-hover group block overflow-hidden rounded-3xl border bg-card"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-primary/20 via-muted to-background">
        <Image
          src={project.coverImg}
          alt={project.companyName}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur">
          {project.type === "Professional" ? "Profissional" : project.type === "Academic" ? "Académico" : "Pessoal"}
        </div>
      </div>
      <div className="space-y-3 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-heading text-2xl tracking-wide">
              {project.companyName}
            </h3>
            {project.tagline && (
              <p className="mt-1 text-sm text-primary">{project.tagline}</p>
            )}
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
            <Icons.arrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {project.shortDescription}
        </p>
        <ChipContainer textArr={project.techStack} />
      </div>
    </Link>
  );
}
