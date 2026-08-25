import { forwardRef } from "react";
import { ChevronDown } from "lucide-react";
import { inputClasses } from "./Field";
import { cn } from "@/lib/utils";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: string[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ options, placeholder, className, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          ref={ref}
          className={cn(inputClasses, "w-full appearance-none pr-10", className)}
          defaultValue=""
          {...props}
        >
          <option value="" disabled>
            {placeholder ?? "Select..."}
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body/50"
          aria-hidden
        />
      </div>
    );
  }
);

Select.displayName = "Select";
