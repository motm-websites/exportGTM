import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteMeta, footerColumns, contactInfo, socialLinks } from "@/content/site";
import { FooterSocialIcons } from "./FooterSocialIcons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#0E0E0E] text-white">
      <div className="absolute inset-0 bg-blueprint-grid-dark opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundImage: "var(--gradient-accent)" }}
                aria-hidden
              />
              <span className="font-display text-lg font-bold">{siteMeta.name}</span>
            </div>
            <p className="mt-3 text-sm font-medium text-white/60">{siteMeta.tagline}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              {siteMeta.description}
            </p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-white/90">{col.title}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/55 transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 md:grid-cols-[1fr_auto] md:items-end">
          <div className="flex flex-col gap-3 text-sm text-white/60">
            <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-2 hover:text-accent">
              <Mail className="h-4 w-4 shrink-0" /> {contactInfo.email}
            </a>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {contactInfo.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2 hover:text-accent"
                >
                  <Phone className="h-4 w-4 shrink-0" /> {phone}
                </a>
              ))}
            </div>
            <p className="flex items-start gap-2 max-w-md">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {contactInfo.address}
            </p>
          </div>
          <FooterSocialIcons social={socialLinks} />
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-white/40">
          © {year} {siteMeta.name}. Helping Indian companies sell internationally.
        </div>
      </div>
    </footer>
  );
}
