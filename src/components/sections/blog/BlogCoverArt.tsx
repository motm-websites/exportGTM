"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Target,
  Users,
  Handshake,
  Globe2,
  ScrollText,
  type LucideIcon,
} from "lucide-react";
import { MomentBlockBackground } from "@/components/animation/MomentBlockBackground";
import { cn } from "@/lib/utils";
import type { BlogTopic } from "@/content/types";

export const blogTopicIcons: Record<BlogTopic, LucideIcon> = {
  "Market Selection": Target,
  "Buyer Development": Users,
  "Export Sales": Handshake,
  "Country Insights": Globe2,
  "Trade Policy": ScrollText,
};

export function BlogCoverArt({
  topic,
  title,
  src,
  alt,
  className,
  sizes,
  preload,
}: {
  topic: BlogTopic;
  title: string;
  src?: string;
  alt?: string;
  className?: string;
  sizes?: string;
  /** Preload the image; only for a cover that is the page's main (LCP) image. */
  preload?: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const Icon = blogTopicIcons[topic] ?? Target;
  const showImage = Boolean(src) && !imageFailed;

  return (
    <div
      className={cn(
        "premium-card-image relative aspect-video w-full overflow-hidden bg-[#0E0E0E]",
        className
      )}
      aria-hidden={!showImage}
    >
      {showImage ? (
        <Image
          src={src!}
          alt={alt ?? `${title} — ExportGTM`}
          fill
          sizes={sizes ?? "(min-width: 768px) 33vw, 100vw"}
          preload={preload}
          className="object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <>
          <MomentBlockBackground />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm">
              <Icon className="h-7 w-7 text-white/90" />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
