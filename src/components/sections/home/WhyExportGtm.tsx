import { HomeEyebrow, homeHeadingClass } from "@/components/ui/SectionHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { MomentBlockBackground } from "@/components/animation/MomentBlockBackground";
import { whyExportGtmContent } from "@/content/homepage";

export function WhyExportGtm() {
  // Statement is two sentences: what we reject, then what we deliver.
  const [rejected, ...rest] = whyExportGtmContent.statement.split(/(?<=\.)\s+/);
  const promise = rest.join(" ");
  const promiseWords = promise.split(" ");
  const highlightFrom = Math.max(0, promiseWords.length - 3);

  return (
    <section className="relative overflow-hidden bg-[#0E0E0E] px-6 py-28 md:py-36">
      <MomentBlockBackground />
      <div className="relative mx-auto max-w-3xl text-center">
        <HomeEyebrow invert>{whyExportGtmContent.eyebrow}</HomeEyebrow>
        <GsapReveal className="mt-7">
          <h2 className={`mx-auto text-white ${homeHeadingClass}`}>
            <span className="block text-white/40 line-through decoration-accent decoration-[3px]">
              {rejected}
            </span>
            {promise && (
              <span className="mt-3 block">
                {promiseWords.slice(0, highlightFrom).join(" ")}{" "}
                <span className="text-gradient-accent">{promiseWords.slice(highlightFrom).join(" ")}</span>
              </span>
            )}
          </h2>
        </GsapReveal>
        <p className="mx-auto mt-8 max-w-xl text-[0.9375rem] leading-relaxed text-white/60 md:text-base">
          {whyExportGtmContent.supporting}
        </p>
      </div>
    </section>
  );
}
