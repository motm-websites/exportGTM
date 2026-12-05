import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import type { BlogBlock } from "@/content/types";

const headingId = (i: number) => `section-${i + 1}`;

function LinkedText({ text, link }: { text: string; link: { text: string; href: string } }) {
  const at = text.indexOf(link.text);
  if (at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <Link href={link.href} className="text-accent underline-offset-2 hover:underline">
        {link.text}
      </Link>
      {text.slice(at + link.text.length)}
    </>
  );
}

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
      {/* "some": long articles are taller than 5 viewports, so the default 20% threshold never fires */}
      <StaggerGrid
        className="mx-auto flex max-w-3xl flex-col gap-6"
        staggerDelay={0.05}
        viewportAmount="some"
      >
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
          ) : block.kind === "ul" ? (
            <StaggerItem key={i}>
              <ul className="flex list-disc flex-col gap-2 pl-6 text-base leading-relaxed text-body md:text-lg">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </StaggerItem>
          ) : block.kind === "table" ? (
            <StaggerItem key={i}>
              <div className="overflow-x-auto rounded-2xl border border-black/8">
                <table className="w-full text-left text-sm text-body md:text-base">
                  <thead className="bg-panel">
                    <tr>
                      {block.columns.map((col) => (
                        <th key={col} scope="col" className="px-4 py-3 font-semibold text-heading">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map(([label, ...cells]) => (
                      <tr key={label} className="border-t border-black/8">
                        <th scope="row" className="px-4 py-3 align-top font-medium text-heading">
                          {label}
                        </th>
                        {cells.map((cell, c) => (
                          <td key={c} className="px-4 py-3 align-top">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </StaggerItem>
          ) : block.kind === "callout" ? (
            <StaggerItem key={i}>
              <aside className="rounded-2xl border border-accent/25 bg-panel p-6 md:p-8">
                <p className="font-display text-xl font-semibold text-heading">{block.heading}</p>
                <p className="mt-3 text-base leading-relaxed text-body md:text-lg">{block.text}</p>
                <div className="mt-6">
                  <Button href={block.cta.href}>
                    {block.cta.label}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </aside>
            </StaggerItem>
          ) : block.kind === "template" ? (
            <StaggerItem key={i}>
              <div className="rounded-2xl border border-black/8 bg-panel p-6 text-base leading-relaxed text-body md:text-lg">
                {block.lines.map((line, l) =>
                  line ? (
                    <p key={l} className={l === 0 ? "font-semibold text-heading" : undefined}>
                      {line}
                    </p>
                  ) : (
                    <div key={l} className="h-4" aria-hidden />
                  )
                )}
              </div>
            </StaggerItem>
          ) : (
            <StaggerItem key={i}>
              <p className="text-base leading-relaxed text-body md:text-lg">
                {block.link ? <LinkedText text={block.text} link={block.link} /> : block.text}
              </p>
            </StaggerItem>
          )
        )}
      </StaggerGrid>
    </section>
  );
}
