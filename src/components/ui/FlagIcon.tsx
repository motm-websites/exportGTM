import * as Flags from "country-flag-icons/react/3x2";
import { cn } from "@/lib/utils";

export function FlagIcon({ iso2, className }: { iso2: string; className?: string }) {
  const Flag = (Flags as Record<string, React.ComponentType<{ className?: string }>>)[iso2];
  if (!Flag) return null;
  return <Flag className={cn("h-6 w-8 rounded-[3px] object-cover shadow-sm", className)} />;
}
