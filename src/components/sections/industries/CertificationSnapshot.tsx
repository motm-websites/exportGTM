import { AlertTriangle, ShieldCheck } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { Card } from "@/components/ui/Card";

export function CertificationSnapshot({
  certifications,
  verifyNote,
  heading = "Typical Certification & Compliance Requirements",
  eyebrow = "Export Snapshot",
  tone = "panel",
}: {
  certifications: string[];
  verifyNote: string;
  heading?: string;
  eyebrow?: string;
  tone?: "panel" | "default";
}) {
  return (
    <section className={tone === "panel" ? "bg-panel px-6 py-20 md:py-28" : "px-6 py-20 md:py-28"}>
      <div className="mx-auto max-w-3xl">
        <span className="eyebrow text-body/60">{eyebrow}</span>
        <MaskedHeading
          as="h2"
          text={heading}
          className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
        />

        <StaggerGrid className="mt-8 flex flex-col gap-4">
          {certifications.map((cert) => (
            <StaggerItem key={cert}>
              <Card className="flex items-start gap-3 py-5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span className="text-sm font-medium text-heading">{cert}</span>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <div className="mt-8 flex gap-3 rounded-2xl border border-accent/20 bg-white p-5">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <p className="text-sm leading-relaxed text-body">
            <strong className="text-heading">Verify before relying on this:</strong> {verifyNote}
          </p>
        </div>
      </div>
    </section>
  );
}
