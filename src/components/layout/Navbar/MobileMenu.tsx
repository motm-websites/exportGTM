"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { EASE } from "@/lib/motion";
import { primaryNav, navCta } from "@/content/site";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="fixed inset-0 z-50 flex flex-col bg-[#0E0E0E]/98 backdrop-blur-xl xl:hidden"
        >
          <div className="flex flex-1 flex-col justify-center gap-2 px-8">
            {primaryNav.map((item, i) => {
              const entries = item.dropdown
                ? item.dropdown.map((d) => ({ label: d.label, href: d.href }))
                : [{ label: item.label, href: item.href! }];
              return entries.map((entry, j) => (
                <motion.div
                  key={entry.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: (i + j) * 0.05, ease: EASE }}
                >
                  <Link
                    href={entry.href}
                    onClick={onClose}
                    className="block py-2.5 font-display text-3xl font-medium text-white/90 transition-colors hover:text-accent"
                  >
                    {entry.label}
                  </Link>
                </motion.div>
              ));
            })}
          </div>
          <div className="px-8 pb-10">
            <Link
              href={navCta.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex min-h-[52px] w-full items-center justify-center rounded-full text-sm font-semibold text-white"
              style={{ backgroundImage: "var(--gradient-accent)" }}
            >
              {navCta.label}
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
