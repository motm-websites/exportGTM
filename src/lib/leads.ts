import type { LeadFormValues } from "@/components/forms/LeadForm.schema";
import type { PopupLeadFormValues } from "@/components/forms/PopupLeadForm.schema";

export async function submitLead(values: LeadFormValues | PopupLeadFormValues): Promise<void> {
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  if (!res.ok) {
    throw new Error("Failed to submit lead");
  }
}
