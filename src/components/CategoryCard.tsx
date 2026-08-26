import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CategoryMeta } from "@/lib/types";
import CategoryIcon from "@/components/icons";
import { getProjectsByCategory } from "@/lib/projects";

export default function CategoryCard({ category }: { category: CategoryMeta }) {
  const count = getProjectsByCategory(category.slug).length;

  return (
    <Link
      href={`/projects/${category.slug}`}
      className="group relative flex flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
        <CategoryIcon icon={category.icon} className="h-5 w-5" />
      </div>

      <h3 className="mt-4 text-lg font-semibold text-foreground">
        {category.name}
      </h3>
      <p className="mt-2 text-sm text-muted">{category.description}</p>

      <div className="mt-6 flex items-center justify-between text-sm">
        <span className="text-muted">{count} projects</span>
        <span className="flex items-center gap-1 font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
          Browse <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}
