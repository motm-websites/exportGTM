"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadFormSchema, type LeadFormValues } from "@/components/forms/LeadForm.schema";
import { submitLead } from "@/lib/leads";

export function useLeadForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: "",
      company: "",
      role: "",
      email: "",
      phone: "",
      industry: "",
      productCategory: "",
      currentExportRegions: "",
      targetRegion: "",
      biggestGrowthChallenge: "",
      message: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setStatus("submitting");
    try {
      await submitLead(values);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  });

  return { form, onSubmit, status };
}
