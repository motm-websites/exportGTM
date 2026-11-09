"use client";

import Link from "next/link";
import { Magnetic } from "@/components/animation/Magnetic";
import { useContactModal } from "@/components/forms/ContactModalProvider";
import { cn } from "@/lib/utils";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  onClick?: () => void;
  /** GA4/GTM event name pushed to dataLayer on click. */
  trackEvent?: string;
}

const base =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ease-[var(--ease-premium)] min-h-[48px]";

const variants = {
  primary:
    "text-white shadow-[0_12px_30px_-10px_rgba(205,62,45,0.55)] hover:shadow-[0_16px_40px_-8px_rgba(205,62,45,0.65)]",
  secondary:
    "border border-black/15 text-heading hover:border-accent hover:text-accent bg-white",
  ghost: "text-heading hover:text-accent",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  onClick,
  trackEvent,
}: ButtonProps) {
  const { openContactModal } = useContactModal();
  const isContactCta = href.startsWith("/contact");

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (trackEvent) {
      (window as unknown as { dataLayer?: object[] }).dataLayer?.push({ event: trackEvent });
    }
    if (isContactCta) {
      e.preventDefault();
      openContactModal();
    }
    onClick?.();
  };

  const content = (
    <Link
      href={href}
      {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
      onClick={handleClick}
      className={cn(base, variants[variant], className)}
      style={variant === "primary" ? { backgroundImage: "var(--gradient-accent)" } : undefined}
    >
      {children}
    </Link>
  );

  if (variant === "primary") {
    return <Magnetic className="inline-block">{content}</Magnetic>;
  }

  return content;
}
