import { cn } from "@/lib/utils";

export function Chip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-black/10 bg-white px-4 py-1.5 text-sm font-medium text-body",
        className
      )}
    >
      {children}
    </span>
  );
}
