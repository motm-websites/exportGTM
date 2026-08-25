import { cn } from "@/lib/utils";

const toneClasses = {
  default: "text-body/60",
  invert: "text-white/70",
  accent: "text-gradient-accent",
};

export function Eyebrow({
  children,
  className,
  tone = "default",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: keyof typeof toneClasses;
}) {
  return <span className={cn("eyebrow", toneClasses[tone], className)}>{children}</span>;
}
