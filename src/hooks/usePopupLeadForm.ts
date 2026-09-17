"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { popupLeadFormSchema, type PopupLeadFormValues } from "@/components/forms/PopupLeadForm.schema";
import { submitLead } from "@/lib/leads";

export function usePopupLeadForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const form = useForm<PopupLeadFormValues>({
    resolver: zodResolver(popupLeadFormSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      industry: "",
      productCategory: "",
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
