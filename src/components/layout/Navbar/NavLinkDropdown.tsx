"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { EASE } from "@/lib/motion";
import type { NavDropdownItem } from "@/content/types";

export function NavLinkDropdown({
  label,
  href,
  items,
}: {
  label: string;
  href: string;
  items: NavDropdownItem[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={href}
        className="whitespace-nowrap px-3 py-2 text-sm font-medium text-heading/80 transition-colors hover:text-accent"
      >
        {label}
      </Link>
      <button
        type="button"
        aria-label={`${label} submenu`}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="-ml-1.5 flex items-center py-2 pr-2 text-heading/80 transition-colors hover:text-accent"
      >
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="absolute left-1/2 top-full z-20 w-80 -translate-x-1/2 pt-3"
          >
            <div className="rounded-2xl border border-black/8 bg-white/95 p-2 shadow-xl backdrop-blur-xl">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-xl px-4 py-3 transition-colors hover:bg-black/[0.03]"
                >
                  <span className="block text-sm font-semibold text-heading">{item.label}</span>
                  <span className="mt-0.5 block text-xs text-body">{item.description}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
