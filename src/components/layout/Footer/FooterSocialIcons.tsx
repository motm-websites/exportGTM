import type { SocialLink, SocialPlatform } from "@/content/types";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.83-2.05 3.77-2.05C21.9 8.59 22 11.3 22 14.3V21h-4v-5.9c0-1.4-.03-3.2-1.95-3.2-1.96 0-2.26 1.53-2.26 3.1V21h-4V9Z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M13.5 22v-8.4h2.8l.4-3.3h-3.2V8.1c0-.95.26-1.6 1.63-1.6H17V3.5A22 22 0 0 0 14.6 3.4c-2.4 0-4 1.46-4 4.13v2.77H8v3.3h2.6V22h2.9Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M18.9 2H22l-7.6 8.7L23.3 22h-6.9l-5.4-7-6.2 7H1.6l8.1-9.3L1 2h7l4.9 6.4L18.9 2Zm-1.2 18h1.9L7.4 4H5.4l12.3 16Z" />
    </svg>
  );
}

const icons: Record<SocialPlatform, React.ComponentType<{ className?: string }>> = {
  linkedin: LinkedinIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  x: XIcon,
};

export function FooterSocialIcons({
  social,
  tone = "dark",
}: {
  social: SocialLink[];
  tone?: "dark" | "light";
}) {
  return (
    <div className="flex items-center gap-3">
      {social.map((s) => {
        const Icon = icons[s.platform];
        return (
          <a
            key={s.platform}
            href={s.href}
            aria-label={s.platform}
            className={
              tone === "dark"
                ? "flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-white/70 transition-colors hover:border-accent hover:text-accent"
                : "flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-body/60 transition-colors hover:border-accent hover:text-accent"
            }
          >
            <Icon className="h-4 w-4" />
          </a>
        );
      })}
    </div>
  );
}
