import type { Difficulty } from "@/lib/types";

const styles: Record<Difficulty, string> = {
  Beginner: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
  Intermediate: "bg-amber-400/10 text-amber-300 border-amber-400/20",
  Advanced: "bg-rose-400/10 text-rose-300 border-rose-400/20",
};

export default function DifficultyBadge({ level }: { level: Difficulty }) {
  return (
    <span
      className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[level]}`}
    >
      {level}
    </span>
  );
}
