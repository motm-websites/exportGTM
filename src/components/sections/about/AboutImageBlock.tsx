import Image from "next/image";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { cn } from "@/lib/utils";

interface AboutImageBlockProps {
  heading: string;
  body: string;
  image: string;
  alt: string;
  tone?: "default" | "panel";
  flip?: boolean;
}

export function AboutImageBlock({
  heading,
  body,
  image,
  alt,
  tone = "default",
  flip = false,
}: AboutImageBlockProps) {
  return (
    <section className={cn(tone === "panel" && "bg-panel", "px-6 py-20 md:py-28")}>
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div
            className={cn(
              "relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-[0_20px_60px_-28px_rgba(0,0,0,0.18)] lg:aspect-auto lg:h-full lg:min-h-[280px]",
              flip && "lg:order-2"
            )}
          >
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className={cn(flip && "lg:order-1")}>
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
        </div>
      </div>
    </section>
  );
}
