import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import CategoryIcon from "@/components/icons";
import ProjectCard from "@/components/ProjectCard";
import { categories, getCategoryMeta, getProjectsByCategory } from "@/lib/projects";
import type { Category } from "@/lib/types";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: Category }>;
}): Promise<Metadata> {
  const { category } = await params;
  const meta = getCategoryMeta(category);
  if (!meta) return {};
  return {
    title: meta.name,
    description: meta.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: Category }>;
}) {
  const { category } = await params;
  const meta = getCategoryMeta(category);
  if (!meta) notFound();

  const projects = getProjectsByCategory(category);

  return (
    <Container className="py-16">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
          <CategoryIcon icon={meta.icon} className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{meta.name}</h1>
          <p className="text-sm text-muted">{projects.length} projects</p>
        </div>
      </div>
      <p className="mt-4 max-w-2xl text-muted">{meta.description}</p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </Container>
  );
}
