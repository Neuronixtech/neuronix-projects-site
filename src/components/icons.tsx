import { Brain, Cpu, Radio, Code2, type LucideIcon } from "lucide-react";

const map: Record<string, LucideIcon> = {
  code: Code2,
  brain: Brain,
  cpu: Cpu,
  wifi: Radio,
};

export default function CategoryIcon({
  icon,
  className,
}: {
  icon: string;
  className?: string;
}) {
  const Icon = map[icon] ?? Code2;
  return <Icon className={className} />;
}
