import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Compass,
  Factory,
  Globe2,
  LineChart,
  Link2,
  Wrench,
} from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";

type RelatedLink = { label: string; href: string; description?: string; featured?: boolean };

// Tag + icon per top-level route, so content needs no extra fields.
const linkKinds: Record<string, { tag: string; icon: typeof Link2 }> = {
  "market-selector": { tag: "Tool", icon: Wrench },
  intelligence: { tag: "Intelligence", icon: LineChart },
  blog: { tag: "Article", icon: BookOpen },
  regions: { tag: "Region", icon: Globe2 },
  industries: { tag: "Industry", icon: Factory },
  services: { tag: "Service", icon: Briefcase },
  "case-studies": { tag: "Case study", icon: Compass },
};
const kindOf = (href: string) => linkKinds[href.split("/")[1]] ?? { tag: "Resource", icon: Link2 };

export function RelatedLinks({
  links,
  heading = "Related",
  tone = "default",
  variant = "default",
  eyebrow = "Keep exploring",
}: {
  eyebrow?: string;
  links: RelatedLink[];
  heading?: string;
  tone?: "default" | "panel";
  variant?: "default" | "cards";
}) {
  if (variant === "cards") {
    const featured = links.find((l) => l.featured);
    const rest = links.filter((l) => l !== featured);
    return (
      <section className={tone === "panel" ? "bg-panel py-20 md:py-28" : "py-20 md:py-28"}>
        <div className="mx-auto max-w-6xl px-6">
          <span className="eyebrow text-body/60">{eyebrow}</span>
          <MaskedHeading
            as="h2"
            text={heading}
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <StaggerGrid
            className={`mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 ${
              rest.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
            }`}
          >
            {rest.map((link) => {
              const { tag, icon: Icon } = kindOf(link.href);
              return (
                <StaggerItem key={link.href} className="h-full">
                  <Link
                    href={link.href}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                      style={{ background: "var(--gradient-accent)" }}
                    />
                    <span className="flex items-center justify-between">
                      <span
                        aria-hidden
                        className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span className="rounded-full bg-black/[0.04] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-body/70">
                        {tag}
                      </span>
                    </span>
                    <span className="mt-5 block flex-1 font-display text-base font-semibold text-heading transition-colors group-hover:text-accent md:text-lg">
                      {link.label}
                    </span>
                    {link.description && (
                      <span className="mt-2 block text-sm leading-relaxed text-body">{link.description}</span>
                    )}
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                      Explore
                      <ArrowUpRight
                        aria-hidden
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
            {featured && (
              <StaggerItem className="col-span-full">
                <Link
                  href={featured.href}
                  className="group flex flex-col items-start justify-between gap-5 rounded-2xl p-7 text-white shadow-lg transition-shadow duration-300 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30 md:flex-row md:items-center md:p-8"
                  style={{ background: "var(--gradient-accent)" }}
                >
                  <span>
                    <span className="eyebrow block text-white/75">Next step</span>
                    <span className="mt-2 block font-display text-xl font-semibold md:text-2xl">
                      {featured.label}
                    </span>
                    {featured.description && (
                      <span className="mt-2 block text-sm text-white/85">{featured.description}</span>
                    )}
                  </span>
                  <span
                    aria-hidden
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </Link>
              </StaggerItem>
            )}
          </StaggerGrid>
        </div>
      </section>
    );
  }

  return (
    <section className={tone === "panel" ? "bg-panel py-20 md:py-28" : "py-20 md:py-28"}>
      <div className="mx-auto max-w-6xl px-6">
        <MaskedHeading
          as="h2"
          text={heading}
          className="font-display text-2xl font-semibold text-heading md:text-3xl"
        />
        <StaggerGrid className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <StaggerItem key={link.href}>
              <Link
                href={link.href}
                className="premium-card group flex h-full items-center justify-between gap-4 p-5 transition-colors hover:text-accent focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30"
              >
                <span>
                  <span className="block font-display text-base font-semibold text-heading transition-colors group-hover:text-accent">
                    {link.label}
                  </span>
                  {link.description && (
                    <span className="mt-1.5 block text-sm leading-relaxed text-body">{link.description}</span>
                  )}
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
