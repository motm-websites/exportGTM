"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import type { IntelligenceCombination } from "@/content/types";

export function IntelligenceFilterGrid({
  combinations,
}: {
  combinations: IntelligenceCombination[];
}) {
  const [country, setCountry] = useState<string | null>(null);
  const [industry, setIndustry] = useState<string | null>(null);

  const countries = useMemo(
    () => Array.from(new Set(combinations.map((c) => c.countryName))),
    [combinations]
  );
  const industries = useMemo(
    () => Array.from(new Set(combinations.map((c) => c.industryName))),
    [combinations]
  );

  const filtered = combinations.filter(
    (c) =>
      (!country || c.countryName === country) && (!industry || c.industryName === industry)
  );

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <FilterGroup label="Country" options={countries} selected={country} onSelect={setCountry} />
        <FilterGroup
          label="Industry"
          options={industries}
          selected={industry}
          onSelect={setIndustry}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="mt-14 text-sm text-body/70">
          No published combination matches those filters yet.{" "}
          <a href="/contact" className="font-semibold text-accent">
            Talk to us
          </a>{" "}
          about the combination you need.
        </p>
      ) : (
        <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {filtered.map((combo) => (
            <StaggerItem key={combo.slug}>
              <Card href={`/intelligence/${combo.slug}`} className="flex h-full flex-col justify-between">
                <div>
                  <span className="eyebrow text-body/60">
                    {combo.industryName} × {combo.countryName}
                  </span>
                  <h2 className="mt-3 font-display text-lg font-semibold text-heading">
                    {combo.h1}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-body">{combo.cardSnapshot}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  View intelligence <ArrowRight className="h-4 w-4" />
                </span>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>
      )}
    </div>
  );
}

function FilterGroup({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: string[];
  selected: string | null;
  onSelect: (value: string | null) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-body/50">
        {label}
      </span>
      <FilterChip active={selected === null} onClick={() => onSelect(null)}>
        All
      </FilterChip>
      {options.map((opt) => (
        <FilterChip key={opt} active={selected === opt} onClick={() => onSelect(opt)}>
          {opt}
        </FilterChip>
      ))}
    </div>
  );
}

function FilterChip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-200",
        active
          ? "border-transparent text-white"
          : "border-black/10 bg-white text-body hover:border-accent hover:text-accent"
      )}
      style={active ? { backgroundImage: "var(--gradient-accent)" } : undefined}
    >
      {children}
    </button>
  );
}
