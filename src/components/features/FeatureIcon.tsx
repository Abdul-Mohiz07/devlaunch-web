import {
  BookOpen,
  Bot,
  Compass,
  Cpu,
  FlaskConical,
  PackageCheck,
  Route,
  Sparkles,
  Stethoscope,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import type { FeatureIcon } from "@/data/features";
import { cn } from "@/lib/utils";

export const featureIconMap: Record<FeatureIcon, LucideIcon> = {
  compass: Compass,
  sparkles: Sparkles,
  cpu: Cpu,
  package: PackageCheck,
  stethoscope: Stethoscope,
  route: Route,
  flask: FlaskConical,
  book: BookOpen,
  bot: Bot,
  trending: TrendingUp,
};

const accentClasses = {
  brand: "border-brand/30 bg-brand/12 text-brand-soft",
  sky: "border-sky/25 bg-sky/10 text-sky",
  violet: "border-violet/25 bg-violet/10 text-violet",
} as const;

export function FeatureIconTile({
  icon,
  accent = "brand",
  className,
}: {
  icon: FeatureIcon;
  accent?: keyof typeof accentClasses;
  className?: string;
}) {
  const Icon = featureIconMap[icon];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-[1.06]",
        accentClasses[accent],
        className,
      )}
    >
      <Icon className="h-[18px] w-[18px]" />
    </span>
  );
}
