import type { Category, CategoryMeta, Project } from "@/lib/types";
import { webDevelopmentProjects } from "@/lib/data/web-development";
import { webDevelopmentProjectsBatch2 } from "@/lib/data/web-development-batch2";
import { webDevelopmentProjectsBatch3 } from "@/lib/data/web-development-batch3";
import { aiProjects } from "@/lib/data/ai-projects";
import { aiProjectsBatch2 } from "@/lib/data/ai-projects-batch2";
import { vlsiProjects } from "@/lib/data/vlsi";
import { iotElectronicsProjects } from "@/lib/data/iot-electronics";

export const categories: CategoryMeta[] = [
  {
    slug: "web-development",
    name: "Web Development",
    shortName: "Web Dev",
    description:
      "Full-stack websites and web apps — college systems, business sites, booking platforms, marketplaces and dashboards.",
    icon: "code",
  },
  {
    slug: "ai-projects",
    name: "AI Projects",
    shortName: "AI",
    description:
      "Machine learning and deep learning projects with trained models and working demos, ready for submission and viva.",
    icon: "brain",
  },
  {
    slug: "vlsi",
    name: "VLSI",
    shortName: "VLSI",
    description:
      "Digital design projects in Verilog HDL — processors, controllers and RTL modules with simulation and synthesis reports.",
    icon: "cpu",
  },
  {
    slug: "iot-electronics",
    name: "IoT / Electronics",
    shortName: "IoT",
    description:
      "Sensor-driven embedded systems and IoT builds with real hardware circuits, cloud dashboards and mobile control.",
    icon: "wifi",
  },
];

export const allProjects: Project[] = [
  ...webDevelopmentProjects,
  ...webDevelopmentProjectsBatch2,
  ...webDevelopmentProjectsBatch3,
  ...aiProjects,
  ...aiProjectsBatch2,
  ...vlsiProjects,
  ...iotElectronicsProjects,
];

export function getCategoryMeta(category: Category): CategoryMeta | undefined {
  return categories.find((c) => c.slug === category);
}

export function getProjectsByCategory(category: Category): Project[] {
  return allProjects.filter((p) => p.category === category);
}

export function getProjectBySlug(
  category: Category,
  slug: string
): Project | undefined {
  return allProjects.find((p) => p.category === category && p.slug === slug);
}

export function getFeaturedProjects(count = 8): Project[] {
  const perCategory = Math.ceil(count / categories.length);
  const picked: Project[] = [];
  for (const c of categories) {
    picked.push(...getProjectsByCategory(c.slug).slice(0, perCategory));
  }
  return picked.slice(0, count);
}
