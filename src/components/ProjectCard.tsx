import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import DifficultyBadge from "@/components/DifficultyBadge";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.category}/${project.slug}`}
      className="group flex h-full flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/40"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold leading-snug text-foreground">
          {project.title}
        </h3>
        <ArrowUpRight
          size={18}
          className="mt-1 shrink-0 text-muted transition-colors group-hover:text-accent"
        />
      </div>

      <p className="mt-2 text-sm text-muted">{project.tagline}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.techStack.slice(0, 4).map((t) => (
          <span
            key={t}
            className="rounded-md border border-border bg-background px-2 py-0.5 text-xs text-muted"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-4">
        <DifficultyBadge level={project.difficulty} />
      </div>
    </Link>
  );
}
