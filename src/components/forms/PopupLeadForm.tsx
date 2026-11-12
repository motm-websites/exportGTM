"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { MessageSquarePlus } from "lucide-react";
import { Modal } from "@/components/ui/Modal";

// Form (react-hook-form + zod) only renders inside the open modal; load it on demand, not on every page.
const PopupLeadFormFields = dynamic(() =>
  import("@/components/forms/PopupLeadFormFields").then((m) => m.PopupLeadFormFields)
);

export function PopupLeadForm() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(205,62,45,0.55)] transition-all duration-300 ease-[var(--ease-premium)] hover:shadow-[0_16px_40px_-8px_rgba(205,62,45,0.65)]"
        style={{ backgroundImage: "var(--gradient-accent)" }}
      >
        <MessageSquarePlus className="h-4 w-4" />
        Get a Proposal
      </button>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="popup-lead-form-heading">
        <h2 id="popup-lead-form-heading" className="font-display text-2xl font-semibold text-heading">
          Request a Proposal
        </h2>
        <p className="mt-2 text-sm text-body">
          Tell us about your product and target markets — we&apos;ll respond within two business
          days.
        </p>
        <PopupLeadFormFields className="mt-8" />
      </Modal>
    </>
  );
}
