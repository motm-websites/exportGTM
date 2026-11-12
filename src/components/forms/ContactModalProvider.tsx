"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Modal } from "@/components/ui/Modal";

// Form (react-hook-form + zod) only renders inside the open modal; load it on demand, not on every page.
const LeadForm = dynamic(() => import("@/components/forms/LeadForm").then((m) => m.LeadForm));

interface ContactModalContextValue {
  openContactModal: () => void;
}

const ContactModalContext = createContext<ContactModalContextValue | null>(null);

export function ContactModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const openContactModal = useCallback(() => setOpen(true), []);
  const closeContactModal = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ openContactModal }), [openContactModal]);

  return (
    <ContactModalContext.Provider value={value}>
      {children}
      <Modal open={open} onClose={closeContactModal} labelledBy="contact-modal-heading">
        <h2 id="contact-modal-heading" className="font-display text-2xl font-semibold text-heading">
          Let&apos;s Build Your Next International Revenue Market.
        </h2>
        <p className="mt-2 text-sm text-body">
          Tell us what you manufacture, where you sell today and where you want to grow.
        </p>
        <LeadForm className="mt-8" compact />
      </Modal>
    </ContactModalContext.Provider>
  );
}

export function useContactModal() {
  const ctx = useContext(ContactModalContext);
  if (!ctx) {
    throw new Error("useContactModal must be used within a ContactModalProvider");
  }
  return ctx;
}
