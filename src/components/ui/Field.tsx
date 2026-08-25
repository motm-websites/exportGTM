import { cn } from "@/lib/utils";

interface FieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export function Field({ label, htmlFor, error, children, className }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-heading">
        {label}
      </label>
      {children}
      {error && (
        <span role="alert" className="text-xs text-accent">
          {error}
        </span>
      )}
    </div>
  );
}

export const inputClasses =
  "min-h-[48px] rounded-xl border border-black/12 bg-white px-4 text-sm text-heading placeholder:text-body/40 outline-none transition-colors duration-200 focus:border-accent focus:ring-2 focus:ring-accent/15";
