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
  /** "home": pill eyebrow, gradient on the last words, slightly smaller heading. */
  variant?: "default" | "home";
  /** Number of trailing heading words shown in the accent gradient ("home" variant). */
  gradientWords?: number;
  className?: string;
}

/** Heading classes shared by every homepage section title, including ones not using this component. */
export const homeHeadingClass =
  "font-display text-[1.75rem] font-semibold leading-[1.15] tracking-tight md:text-[2.125rem] lg:text-[2.625rem]";

export function HomeEyebrow({ children, invert = false }: { children: React.ReactNode; invert?: boolean }) {
  return (
    <span
      className={cn(
        "eyebrow inline-flex items-center gap-2 rounded-full px-3.5 py-1.5",
        invert ? "bg-white/10 text-white" : "bg-accent/10 text-accent"
      )}
    >
      <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", invert ? "bg-white" : "bg-accent")} />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  heading,
  intro,
  align = "left",
  tone = "default",
  as = "h2",
  variant = "default",
  gradientWords = 2,
  className,
}: SectionHeadingProps) {
  const home = variant === "home";

  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {home ? (
        <HomeEyebrow invert={tone === "invert"}>{eyebrow}</HomeEyebrow>
      ) : (
        <Eyebrow tone={tone === "invert" ? "invert" : "default"}>{eyebrow}</Eyebrow>
      )}
      <MaskedHeading
        as={as}
        text={heading}
        gradientWords={home ? gradientWords : 0}
        className={cn(
          home
            ? cn("mt-5 max-w-3xl", homeHeadingClass)
            : "mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.1] md:text-4xl lg:text-5xl",
          tone === "invert" ? "text-white" : "text-heading",
          align === "center" && "mx-auto"
        )}
      />
      {intro && (
        <p
          className={cn(
            home
              ? "mt-5 max-w-2xl text-[0.9375rem] leading-relaxed md:text-base"
              : "mt-5 max-w-2xl text-base md:text-lg",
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
