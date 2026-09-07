"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { primaryNav, navCta, siteMeta } from "@/content/site";
import { NavDropdown } from "./NavDropdown";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <div className="flex w-full max-w-7xl items-center justify-between gap-3 rounded-full border border-black/8 bg-white/70 px-4 py-2 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.15)] backdrop-blur-xl">
          <Link href="/" className="flex shrink-0 items-center gap-2 px-2 py-1.5">
            <Image
              src="/images/blog/logo-mark.png"
              alt=""
              width={1020}
              height={749}
              priority
              className="h-9 w-auto shrink-0"
            />
            <span className="whitespace-nowrap font-display text-lg font-bold text-heading">
              {siteMeta.name}
            </span>
          </Link>

          <nav className="hidden items-center xl:flex">
            {primaryNav.map((item) =>
              item.dropdown ? (
                <NavDropdown key={item.label} label={item.label} items={item.dropdown} />
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  className="whitespace-nowrap px-3 py-2 text-sm font-medium text-heading/80 transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={navCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[40px] items-center whitespace-nowrap rounded-full px-5 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03] xl:inline-flex"
              style={{ backgroundImage: "var(--gradient-accent)" }}
            >
              {navCta.label}
            </Link>
            <button
              className="flex h-11 w-11 items-center justify-center rounded-full text-heading xl:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <button
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
          className="fixed right-6 top-6 z-[60] flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white xl:hidden"
        >
          <X className="h-6 w-6" />
        </button>
      )}
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
