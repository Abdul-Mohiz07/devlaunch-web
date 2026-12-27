import {
  Bell,
  BookOpen,
  Bot,
  Compass,
  FlaskConical,
  Layers,
  Map,
  PackageCheck,
  Route,
  Stethoscope,
  TrendingUp,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import type { FeatureIcon } from "@/data/features";
import { cn } from "@/lib/utils";

export const featureIconMap: Record<FeatureIcon, LucideIcon> = {
  compass: Compass,
  route: Route,
  toolkit: Wrench,
  package: PackageCheck,
  stethoscope: Stethoscope,
  layers: Layers,
  map: Map,
  flask: FlaskConical,
  book: BookOpen,
  bot: Bot,
  trending: TrendingUp,
  bell: Bell,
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
