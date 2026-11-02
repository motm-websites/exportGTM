import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import type { BlogBlock } from "@/content/types";

const headingId = (i: number) => `section-${i + 1}`;

export function ArticleBody({ blocks }: { blocks: BlogBlock[] }) {
  const headings = blocks.flatMap((block) => (block.kind === "h2" ? [block.text] : []));
  let h2Index = -1;

  return (
    <section className="px-6 pb-24">
      {headings.length > 1 && (
        <nav
          aria-label="Table of contents"
          className="mx-auto mb-10 max-w-3xl rounded-2xl border border-black/8 bg-panel p-6"
        >
          <p className="eyebrow text-body/60">In this guide</p>
          <ol className="mt-4 flex list-decimal flex-col gap-2 pl-5 text-sm text-body md:text-base">
            {headings.map((text, i) => (
              <li key={text}>
                <a href={`#${headingId(i)}`} className="hover:text-accent hover:underline">
                  {text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <StaggerGrid className="mx-auto flex max-w-3xl flex-col gap-6" staggerDelay={0.05}>
        {blocks.map((block, i) =>
          block.kind === "h2" ? (
            <StaggerItem key={i}>
              <h2
                id={headingId(++h2Index)}
                className="mt-4 scroll-mt-28 font-display text-2xl font-semibold text-heading"
              >
                {block.text}
              </h2>
            </StaggerItem>
          ) : (
            <StaggerItem key={i}>
              <p className="text-base leading-relaxed text-body md:text-lg">{block.text}</p>
            </StaggerItem>
          )
        )}
      </StaggerGrid>
    </section>
  );
}
