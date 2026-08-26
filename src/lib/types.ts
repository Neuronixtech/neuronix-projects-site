export type Category =
  | "web-development"
  | "ai-projects"
  | "vlsi"
  | "iot-electronics";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface Project {
  slug: string;
  title: string;
  category: Category;
  tagline: string;
  description: string;
  techStack: string[];
  difficulty: Difficulty;
  features: string[];
}

export interface CategoryMeta {
  slug: Category;
  name: string;
  shortName: string;
  description: string;
  icon: string;
}
