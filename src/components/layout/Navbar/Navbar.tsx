"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import { primaryNav, navCta, siteMeta } from "@/content/site";
import { NavDropdown } from "./NavDropdown";
import { NavLinkDropdown } from "./NavLinkDropdown";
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
              width={49}
              height={36}
              loading="eager"
              className="h-9 w-auto shrink-0"
            />
            <span className="whitespace-nowrap font-display text-lg font-bold text-heading">
              {siteMeta.name}
            </span>
          </Link>

          <div className="hidden shrink-0 items-center border-l border-black/10 pl-3 xl:flex">
            <span className="whitespace-nowrap text-xs text-body/70">
              A brand under{" "}
              <a
                href="https://www.motm.tech/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-heading transition-colors hover:text-accent"
              >
                MOTM Technologies
              </a>
            </span>
          </div>

          <nav className="hidden items-center xl:flex">
            {primaryNav.map((item) =>
              item.dropdown && item.href ? (
                <NavLinkDropdown
                  key={item.label}
                  label={item.label}
                  href={item.href}
                  items={item.dropdown}
                />
              ) : item.dropdown ? (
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

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
