"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { EASE } from "@/lib/motion";
import { Field, inputClasses } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { useLeadForm } from "@/hooks/useLeadForm";
import { roleOptions, lookingForOptions } from "./LeadForm.schema";
import { cn } from "@/lib/utils";

interface LeadFormProps {
  defaultLookingFor?: (typeof lookingForOptions)[number];
  className?: string;
}

export function LeadForm({ defaultLookingFor, className }: LeadFormProps) {
  const { form, onSubmit, status } = useLeadForm(defaultLookingFor);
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

      <Field label="Role" htmlFor="role" error={errors.role?.message}>
        <Select id="role" options={[...roleOptions]} placeholder="Select your role" {...register("role")} />
      </Field>

      <Field label="Company Website" htmlFor="companyWebsite" error={errors.companyWebsite?.message}>
        <input
          id="companyWebsite"
          placeholder="https://"
          className={inputClasses}
          {...register("companyWebsite")}
        />
      </Field>

      <Field label="Product Category" htmlFor="productCategory" error={errors.productCategory?.message}>
        <input id="productCategory" className={inputClasses} {...register("productCategory")} />
      </Field>

      <Field label="Target Country/Countries" htmlFor="targetCountries" error={errors.targetCountries?.message}>
        <input
          id="targetCountries"
          placeholder="If known"
          className={inputClasses}
          {...register("targetCountries")}
        />
      </Field>

      <Field label="Email" htmlFor="email" error={errors.email?.message}>
        <input id="email" type="email" className={inputClasses} {...register("email")} />
      </Field>

      <Field label="Phone" htmlFor="phone" error={errors.phone?.message}>
        <input id="phone" type="tel" className={inputClasses} {...register("phone")} />
      </Field>

      <Field
        label="What are you looking for?"
        htmlFor="lookingFor"
        error={errors.lookingFor?.message}
        className="sm:col-span-2"
      >
        <Select
          id="lookingFor"
          options={[...lookingForOptions]}
          placeholder="Select one"
          {...register("lookingFor")}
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
