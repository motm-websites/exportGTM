import { BadgeCheck, ClipboardList, MapPin, Network, type LucideIcon } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";

// Icons follow the GCC criteria order: procurement, channel partners, local presence, proof of quality.
const defaultIcons: LucideIcon[] = [ClipboardList, Network, MapPin, BadgeCheck];

export function BuyerCriteria({
  heading,
  intro,
  items,
  icons = defaultIcons,
  eyebrow = "Buyer criteria",
}: {
  heading: string;
  intro?: string;
  eyebrow?: string;
  items: { title: string; description?: string }[];
  /** One icon per item, in order. */
  icons?: LucideIcon[];
}) {
  // Four fit one row; other counts wrap in rows of three, last row centered.
  const itemWidth =
    items.length === 4 ? "lg:w-[calc(25%-15px)]" : "lg:w-[calc(33.333%-13.334px)]";
  return (
    <section className="relative overflow-hidden bg-moment px-6 py-20 text-white md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gradient-accent)" }}
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-white/60">{eyebrow}</span>
          <MaskedHeading
            as="h2"
            text={heading}
            className="mt-3 font-display text-2xl font-semibold text-white md:text-3xl"
          />
          {intro && <p className="mt-4 text-white/70">{intro}</p>}
        </div>

        <StaggerGrid className="mt-12 flex flex-wrap justify-center gap-5" staggerDelay={0.08}>
          {items.map((item, i) => {
            const Icon = icons[i] ?? BadgeCheck;
            return (
              <StaggerItem key={item.title} className={`w-full sm:w-[calc(50%-10px)] ${itemWidth}`}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07]">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                    style={{ background: "var(--gradient-accent)" }}
                  />
                  <span className="flex items-center justify-between">
                    <span
                      aria-hidden
                      className="grid h-11 w-11 place-items-center rounded-xl text-white shadow-lg"
                      style={{ background: "var(--gradient-accent)" }}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span aria-hidden className="font-display text-sm font-semibold tabular-nums text-white/30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">{item.title}</h3>
                  {item.description && (
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{item.description}</p>
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
