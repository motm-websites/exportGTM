import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import type { BlogBlock } from "@/content/types";

export function ArticleBody({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <section className="px-6 pb-24">
      <StaggerGrid className="mx-auto flex max-w-3xl flex-col gap-6" staggerDelay={0.05}>
        {blocks.map((block, i) =>
          block.kind === "h2" ? (
            <StaggerItem key={i}>
              <h2 className="mt-4 font-display text-2xl font-semibold text-heading">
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
