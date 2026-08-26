import type { Metadata } from "next";
import Container from "@/components/Container";
import CategoryIcon from "@/components/icons";
import { categories } from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn more about ${siteConfig.name}.`,
};

export default function AboutPage() {
  return (
    <Container className="py-16">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold sm:text-4xl">About {siteConfig.name}</h1>
        <p className="mt-4 text-muted">
          {siteConfig.name} helps students find well-built, well-documented
          academic projects across Web Development, AI, VLSI and
          IoT/Electronics. Every project is built with a real, working
          implementation, a clear explanation of how it works, and the
          documentation needed to understand and present it confidently.
        </p>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => (
          <div
            key={c.slug}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
              <CategoryIcon icon={c.icon} className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-semibold">{c.name}</h3>
            <p className="mt-2 text-sm text-muted">{c.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 max-w-2xl">
        <h2 className="text-xl font-bold">Our approach</h2>
        <ul className="mt-4 space-y-3 text-sm text-muted">
          <li>
            &bull; Real, working implementations — not just boilerplate templates.
          </li>
          <li>
            &bull; Clear documentation and reports to support your submission and viva.
          </li>
          <li>
            &bull; Direct support to help you understand and explain the project.
          </li>
        </ul>
      </div>
    </Container>
  );
}
