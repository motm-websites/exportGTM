import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";

export function RelatedLinks({
  links,
  heading = "Related",
  tone = "default",
}: {
  links: { label: string; href: string; description?: string }[];
  heading?: string;
  tone?: "default" | "panel";
}) {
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
