import { Card } from "@/components/ui/Card";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import type { ServiceFeature } from "@/content/services";

export function WhatThisCovers({
  features,
  tone = "default",
  heading = "What This Service Covers",
}: {
  features: ServiceFeature[];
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
        <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {features.map((feature, i) => (
            <StaggerItem key={feature.title}>
              <Card className="h-full">
                <span className="font-display text-2xl font-semibold text-gradient-accent">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-heading">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{feature.description}</p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
