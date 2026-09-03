import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  FileCheck2,
  FileQuestion,
  HelpCircle,
  MessageCircleQuestion,
  PackageCheck,
} from "lucide-react";
import Container from "@/components/Container";
import CategoryCard from "@/components/CategoryCard";
import ProjectCard from "@/components/ProjectCard";
import { categories, getFeaturedProjects } from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";

const painPoints = [
  {
    icon: HelpCircle,
    title: "Not sure where to start",
    description:
      "The scope feels overwhelming. You have ideas, but no clear path from concept to completion.",
  },
  {
    icon: Clock,
    title: "Running out of time",
    description:
      "Deadlines are approaching. Reviews are scheduled. The pressure is real and growing.",
  },
  {
    icon: FileQuestion,
    title: "Can't explain the work",
    description:
      "Even if the code runs, you're worried about defending it during a viva or review.",
  },
  {
    icon: AlertTriangle,
    title: "Fear of the review panel",
    description:
      "You've heard stories. Tough questions, failed projects, harsh feedback. It's stressful.",
  },
];

const steps = [
  {
    icon: FileCheck2,
    title: "Browse the catalog",
    description:
      "Explore projects across Web Development, AI, VLSI and IoT/Electronics with full descriptions and tech stacks.",
  },
  {
    icon: MessageCircleQuestion,
    title: "Send an enquiry",
    description:
      "Found something you like? Enquire via WhatsApp or email and we'll get back with full details.",
  },
  {
    icon: PackageCheck,
    title: "Get it delivered",
    description:
      "Receive source code, documentation and support to help you understand and present the project confidently.",
  },
];

export default function Home() {
  const featured = getFeaturedProjects(8);

  return (
    <>
      <section className="bg-grid relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-accent/10 via-transparent to-transparent" />
        <Container className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
              {siteConfig.name}
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
              Academic projects that are{" "}
              <span className="text-gradient">actually worth submitting</span>
            </h1>
            <p className="mt-6 text-lg text-muted">
              {siteConfig.description}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/projects/web-development"
                className="flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                Browse Projects <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/40"
              >
                Talk to Us
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-border py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              If this sounds familiar, you&apos;re not alone.
            </h2>
            <p className="mt-3 text-muted">
              These feelings are shared by thousands of students every
              semester. Recognizing them is the first step toward clarity.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {painPoints.map((point) => (
              <div
                key={point.title}
                className="flex items-start gap-4 rounded-xl border border-border bg-surface p-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
                  <point.icon size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Four categories, one place
            </h2>
            <p className="mt-3 text-muted">
              Pick a domain and browse ready-made projects with clear
              descriptions, tech stacks and difficulty levels.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <CategoryCard key={c.slug} category={c} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-surface/40 py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Featured projects
              </h2>
              <p className="mt-2 text-muted">
                A quick sample from across all categories.
              </p>
            </div>
            <Link
              href="/projects/web-development"
              className="flex items-center gap-1 text-sm font-medium text-accent"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProjectCard key={`${p.category}-${p.slug}`} project={p} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">How it works</h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {steps.map((step, i) => (
              <div key={step.title} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface text-accent">
                  <step.icon size={20} />
                </div>
                <h3 className="mt-4 font-semibold">
                  {i + 1}. {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-20">
        <Container>
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-border bg-surface p-10 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                Have a specific requirement?
              </h2>
              <p className="mt-2 text-muted">
                Tell us your topic and we&apos;ll help you find or customize
                the right project.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Contact Us
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
