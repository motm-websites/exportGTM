import Link from "next/link";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
}

export function Card({ children, className, href }: CardProps) {
  const classes = cn("premium-card p-8", className);

  if (href) {
    return (
      <Link href={href} className={cn(classes, "block focus:outline-none")}>
        {children}
      </Link>
    );
  }

  return <div className={classes}>{children}</div>;
}
