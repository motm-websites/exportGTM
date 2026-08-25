import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  direction?: "left" | "right";
  className?: string;
}

export function Marquee({ items, direction = "left", className }: MarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div className={cn("marquee-group overflow-hidden", className)}>
      <div
        className={cn(
          "marquee-track flex w-max gap-10 will-change-transform",
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        )}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="shrink-0 text-sm font-medium tracking-wide text-body/50 grayscale transition duration-300 hover:text-accent hover:grayscale-0"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
