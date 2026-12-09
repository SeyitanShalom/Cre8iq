import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border text-foreground">
      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-6 py-14 sm:px-10 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-14">
        <div className="flex flex-col items-start">
          <Link
            href="/"
            aria-label="Cre8iq home"
            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <BrandLogo className="h-auto w-32" />
          </Link>
          <p className="mt-5 max-w-md text-base leading-7 text-muted">
            My personal creative space for building thoughtful brands,
            intuitive interfaces, and refined websites.
          </p>
          <p className="mt-7 text-sm font-semibold uppercase tracking-[0.18em] text-accent-strong dark:text-accent">
            Crafted with intent
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
              Explore
            </p>
            <nav aria-label="Footer navigation" className="mt-4 grid gap-3">
              {siteConfig.navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="w-fit text-base text-foreground/80 transition-colors hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
              Get in touch
            </p>
            <div className="mt-4 grid justify-items-start gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-base text-foreground/80 transition-colors hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:hover:text-accent"
              >
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="text-base text-foreground/80 transition-colors hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:hover:text-accent"
              >
                {siteConfig.whatsappDisplay}
              </a>
              <Link
                href="/contact"
                className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-deep-navy transition-colors hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Start a conversation
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-border px-6 py-5 sm:px-10 lg:px-14">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Cre8iq.</p>
          <p>Crafted with intent in Lagos, Nigeria.</p>
        </div>
      </div>
    </footer>
  );
}
