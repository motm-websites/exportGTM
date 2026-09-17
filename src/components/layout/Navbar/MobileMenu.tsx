"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { EASE } from "@/lib/motion";
import { primaryNav, navCta } from "@/content/site";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-background xl:hidden"
        >
          <div className="flex items-center justify-between px-6 pt-6">
            <Link href="/" onClick={onClose} className="flex items-center gap-2">
              <Image
                src="/images/blog/logo-mark.png"
                alt=""
                width={1020}
                height={749}
                className="h-8 w-auto shrink-0"
              />
              <span className="whitespace-nowrap font-display text-lg font-bold">
                <span className="text-accent">Export</span>
                <span className="text-heading">GTM</span>
              </span>
            </Link>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-full text-heading"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex flex-1 flex-col gap-1 px-8 pt-10">
            {primaryNav.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
              >
                {item.dropdown && item.href ? (
                  <div>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="block flex-1 py-2.5 font-display text-2xl font-semibold text-heading transition-colors hover:text-accent"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown((cur) => (cur === item.label ? null : item.label))
                        }
                        aria-label={`${item.label} submenu`}
                        aria-expanded={openDropdown === item.label}
                        className="flex h-11 w-11 shrink-0 items-center justify-center text-heading"
                      >
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 transition-transform ${
                            openDropdown === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                    <AnimatePresence initial={false}>
                      {openDropdown === item.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-1 py-1 pl-2">
                            {item.dropdown.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={onClose}
                                className="block py-2 font-body text-base font-medium text-body transition-colors hover:text-accent"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : item.dropdown ? (
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown((cur) => (cur === item.label ? null : item.label))
                      }
                      aria-expanded={openDropdown === item.label}
                      className="flex w-full items-center justify-between py-2.5 font-display text-2xl font-semibold text-heading transition-colors hover:text-accent"
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform ${
                          openDropdown === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {openDropdown === item.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-1 py-1 pl-2">
                            {item.dropdown.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={onClose}
                                className="block py-2 font-body text-base font-medium text-body transition-colors hover:text-accent"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    href={item.href!}
                    onClick={onClose}
                    className="block py-2.5 font-display text-2xl font-semibold text-heading transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                )}
              </motion.div>
            ))}
          </div>

          <div className="px-8 pb-10 pt-6">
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
