import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Container from "@/components/Container";
import DifficultyBadge from "@/components/DifficultyBadge";
import EnquiryActions from "@/components/EnquiryActions";
import ProjectCard from "@/components/ProjectCard";
import {
  allProjects,
  getCategoryMeta,
  getProjectBySlug,
  getProjectsByCategory,
} from "@/lib/projects";
import type { Category } from "@/lib/types";

export function generateStaticParams() {
  return allProjects.map((p) => ({ category: p.category, slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: Category; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const project = getProjectBySlug(category, slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ category: Category; slug: string }>;
}) {
  const { category, slug } = await params;
  const project = getProjectBySlug(category, slug);
  const categoryMeta = getCategoryMeta(category);
  if (!project || !categoryMeta) notFound();

  const related = getProjectsByCategory(category)
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  return (
    <Container className="py-16">
      <Link
        href={`/projects/${category}`}
        className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
      >
        <ArrowLeft size={14} /> Back to {categoryMeta.name}
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DifficultyBadge level={project.difficulty} />
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 text-lg text-muted">{project.tagline}</p>

          <p className="mt-8 leading-relaxed text-foreground/90">
            {project.description}
          </p>

          <h2 className="mt-10 text-lg font-semibold">What&apos;s included</h2>
          <ul className="mt-4 space-y-3">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-foreground/90">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" />
                {f}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-lg font-semibold">Tech stack</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((t) => (
              <span
                key={t}
                className="rounded-md border border-border bg-surface px-3 py-1 text-sm text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-border bg-surface p-6">
            <h2 className="text-base font-semibold">Interested in this project?</h2>
            <p className="mt-2 text-sm text-muted">
              Send us an enquiry and we&apos;ll get back to you with full
              details, pricing and delivery timeline.
            </p>
            <div className="mt-5">
              <EnquiryActions projectTitle={project.title} />
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <div className="mt-16 border-t border-border pt-12">
          <h2 className="text-xl font-bold">More in {categoryMeta.name}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      )}
    </Container>
  );
}
