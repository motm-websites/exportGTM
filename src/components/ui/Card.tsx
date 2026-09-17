"use client";

import Link from "next/link";
import { useContactModal } from "@/components/forms/ContactModalProvider";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
}

export function Card({ children, className, href }: CardProps) {
  const { openContactModal } = useContactModal();
  const classes = cn("premium-card p-8", className);

  if (href) {
    const isContactCta = href.startsWith("/contact");

    return (
      <Link
        href={href}
        onClick={
          isContactCta
            ? (e) => {
                e.preventDefault();
                openContactModal();
              }
            : undefined
        }
        className={cn(classes, "block focus:outline-none")}
      >
        {children}
      </Link>
    );
  }

  return <div className={classes}>{children}</div>;
}
