"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { EASE } from "@/lib/motion";
import { Field, inputClasses } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { useLeadForm } from "@/hooks/useLeadForm";
import { revenueRangeOptions } from "./LeadForm.schema";
import { cn } from "@/lib/utils";

interface LeadFormProps {
  className?: string;
  compact?: boolean;
}

export function LeadForm({ className, compact = false }: LeadFormProps) {
  const { form, onSubmit, status } = useLeadForm(compact);
  const {
    register,
    formState: { errors },
  } = form;

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className={cn(
          "flex flex-col items-center gap-4 rounded-3xl bg-white p-10 text-center",
          className
        )}
      >
        <CheckCircle2 className="h-12 w-12 text-accent" />
        <h3 className="font-display text-2xl font-semibold text-heading">Thanks — you&apos;re on our radar.</h3>
        <p className="max-w-sm text-body">
          We&apos;ll be in touch within two business days with next steps.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={cn("grid grid-cols-1 gap-5 sm:grid-cols-2", className)} noValidate>
      <Field label="Name" htmlFor="name" error={errors.name?.message}>
        <input id="name" className={inputClasses} {...register("name")} />
      </Field>

      <Field label="Company" htmlFor="company" error={errors.company?.message}>
        <input id="company" className={inputClasses} {...register("company")} />
      </Field>

      {!compact && (
        <Field label="Role" htmlFor="role" error={errors.role?.message}>
          <input
            id="role"
            placeholder="e.g. Founder, Export Manager"
            className={inputClasses}
            {...register("role")}
          />
        </Field>
      )}

      <Field label="Email" htmlFor="email" error={errors.email?.message}>
        <input id="email" type="email" className={inputClasses} {...register("email")} />
      </Field>

      <Field label="Phone *" htmlFor="phone" error={errors.phone?.message}>
        <input id="phone" type="tel" required className={inputClasses} {...register("phone")} />
      </Field>

      <Field label="Industry" htmlFor="industry" error={errors.industry?.message}>
        <input id="industry" className={inputClasses} {...register("industry")} />
      </Field>

      {!compact && (
        <Field label="Product Category" htmlFor="productCategory" error={errors.productCategory?.message}>
          <input id="productCategory" className={inputClasses} {...register("productCategory")} />
        </Field>
      )}

      <Field
        label="Current Export Regions"
        htmlFor="currentExportRegions"
        error={errors.currentExportRegions?.message}
      >
        <input
          id="currentExportRegions"
          placeholder="If any — otherwise leave blank"
          className={inputClasses}
          {...register("currentExportRegions")}
        />
      </Field>

      <Field label="Target Region" htmlFor="targetRegion" error={errors.targetRegion?.message}>
        <input
          id="targetRegion"
          placeholder="e.g. Middle East & GCC, Europe"
          className={inputClasses}
          {...register("targetRegion")}
        />
      </Field>

      {!compact && (
        <Field
          label="Current Export Revenue Range"
          htmlFor="currentExportRevenueRange"
          error={errors.currentExportRevenueRange?.message}
          className="sm:col-span-2"
        >
          <Select
            id="currentExportRevenueRange"
            options={[...revenueRangeOptions]}
            placeholder="Select a range"
            {...register("currentExportRevenueRange")}
          />
        </Field>
      )}

      {!compact && (
        <Field
          label="Biggest International Growth Challenge"
          htmlFor="biggestGrowthChallenge"
          error={errors.biggestGrowthChallenge?.message}
          className="sm:col-span-2"
        >
          <textarea
            id="biggestGrowthChallenge"
            rows={3}
            className={cn(inputClasses, "min-h-[96px] py-3")}
            {...register("biggestGrowthChallenge")}
          />
        </Field>
      )}

      <Field label="Message" htmlFor="message" error={errors.message?.message} className="sm:col-span-2">
        <textarea
          id="message"
          rows={3}
          placeholder="Anything else we should know?"
          className={cn(inputClasses, "min-h-[96px] py-3")}
          {...register("message")}
        />
      </Field>

      <div className="sm:col-span-2 mt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-opacity duration-300 disabled:opacity-70 sm:w-auto"
          style={{ backgroundImage: "var(--gradient-accent)" }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {status === "submitting" ? (
              <motion.span
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting...
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Submit
              </motion.span>
            )}
          </AnimatePresence>
        </button>
        {status === "error" && (
          <p className="mt-3 text-sm text-accent">
            Something went wrong — please try again or email hello@motm.tech directly.
          </p>
        )}
      </div>
    </form>
  );
}
