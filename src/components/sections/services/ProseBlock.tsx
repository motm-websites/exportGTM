import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";

export function ProseBlock({
  heading,
  body,
  tone = "default",
}: {
  heading: string;
  body: string;
  tone?: "default" | "panel";
}) {
  return (
    <section className={tone === "panel" ? "bg-panel px-6 py-20 md:py-28" : "px-6 py-20 md:py-28"}>
      <div className="mx-auto max-w-3xl">
        <MaskedHeading
          as="h2"
          text={heading}
          className="font-display text-2xl font-semibold text-heading md:text-3xl"
        />
        <GsapReveal
          as="p"
          className="mt-6 whitespace-pre-line text-base leading-relaxed text-body md:text-lg"
        >
          {body}
        </GsapReveal>
      </div>
    </section>
  );
}
