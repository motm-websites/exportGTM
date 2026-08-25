import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { Eyebrow } from "./Eyebrow";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "default" | "invert";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  intro,
  align = "left",
  tone = "default",
  as = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <Eyebrow tone={tone === "invert" ? "invert" : "default"}>{eyebrow}</Eyebrow>
      <MaskedHeading
        as={as}
        text={heading}
        className={cn(
          "mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.1] md:text-4xl lg:text-5xl",
          tone === "invert" ? "text-white" : "text-heading",
          align === "center" && "mx-auto"
        )}
      />
      {intro && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base md:text-lg",
            tone === "invert" ? "text-white/70" : "text-body",
            align === "center" && "mx-auto"
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
