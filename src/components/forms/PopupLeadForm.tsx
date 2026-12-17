"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { CalendarDays, ClipboardList, MessageCircle, TrendingUp, X } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { contactInfo, navCta } from "@/content/site";

// Form (react-hook-form + zod) only renders inside the open modal; load it on demand, not on every page.
const PopupLeadFormFields = dynamic(() =>
  import("@/components/forms/PopupLeadFormFields").then((m) => m.PopupLeadFormFields)
);

const whatsappHref = `https://wa.me/${contactInfo.phones[0].replace(/\D/g, "")}`;

const optionClasses =
  "flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold text-heading transition-colors hover:bg-black/5 focus-visible:bg-black/5 focus-visible:outline-none";
const iconClasses = "h-5 w-5 shrink-0 text-accent";

export function PopupLeadForm() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <>
      <div ref={wrapperRef} className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        {menuOpen && (
          <div
            id="grow-export-menu"
            role="menu"
            aria-label="Grow Your Export Business"
            className="w-72 max-w-[calc(100vw-2rem)] rounded-3xl bg-white p-2 shadow-2xl ring-1 ring-black/5"
          >
            <button
              type="button"
              role="menuitem"
              className={optionClasses}
              onClick={() => {
                setMenuOpen(false);
                setOpen(true);
              }}
            >
              <ClipboardList className={iconClasses} />
              Fill Contact Form
            </button>
            <a
              role="menuitem"
              href={navCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className={optionClasses}
              onClick={() => setMenuOpen(false)}
            >
              <CalendarDays className={iconClasses} />
              Book a Meeting
            </a>
            <a
              role="menuitem"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={optionClasses}
              onClick={() => setMenuOpen(false)}
            >
              <MessageCircle className={iconClasses} />
              Chat on WhatsApp
            </a>
          </div>
        )}
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-controls="grow-export-menu"
          onClick={() => setMenuOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(205,62,45,0.55)] transition-all duration-300 ease-[var(--ease-premium)] hover:shadow-[0_16px_40px_-8px_rgba(205,62,45,0.65)]"
          style={{ backgroundImage: "var(--gradient-accent)" }}
        >
          {menuOpen ? <X className="h-4 w-4" /> : <TrendingUp className="h-4 w-4" />}
          Grow Your Export Business
        </button>
      </div>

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
