"use client";

import gsap from "gsap";
import {
  ArrowRight,
  BriefcaseBusiness,
  Home,
  Layers3,
  Menu,
  Send,
  UserRound,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { siteConfig } from "@/lib/site";

function isActiveLink(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

const navIcons = {
  "/": Home,
  "/about": UserRound,
  "/services": Layers3,
  "/portfolio": BriefcaseBusiness,
  "/contact": Send,
};

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const chromeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chrome = chromeRef.current;

    if (!chrome || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.fromTo(
      chrome,
      { autoAlpha: 0, y: -18, scale: 0.96 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: "expo.out", delay: 0.16 },
    );
  }, []);

  useEffect(() => {
    const closeOnHistoryNavigation = () => setIsMenuOpen(false);

    window.addEventListener("popstate", closeOnHistoryNavigation);

    return () => {
      window.removeEventListener("popstate", closeOnHistoryNavigation);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const desktopQuery = window.matchMedia("(min-width: 1280px)");
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    desktopQuery.addEventListener("change", closeOnDesktop);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      desktopQuery.removeEventListener("change", closeOnDesktop);
    };
  }, [isMenuOpen]);

  return (
    <header className="fixed left-1/2 top-3 z-[80] w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2 text-foreground sm:top-4 sm:w-[calc(100%-2rem)]">
      <div
        ref={chromeRef}
        className="cre8iq-glass flex min-h-16 items-center justify-between gap-2 rounded-full px-2 py-2 sm:gap-4 sm:px-3"
      >
        <Link
          href="/"
          aria-label="Cre8iq home"
          className="button-lift flex h-11 shrink-0 items-center rounded-full px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-4"
          onClick={() => setIsMenuOpen(false)}
        >
          <BrandLogo className="h-auto w-24 sm:w-28" priority />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 xl:flex">
          {siteConfig.navLinks.map((link) => {
            const isActive = isActiveLink(pathname, link.href);
            const NavIcon = navIcons[link.href as keyof typeof navIcons];

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isActive
                    ? "border-border bg-surface text-foreground"
                    : "border-transparent text-muted hover:bg-surface hover:text-foreground"
                }`}
              >
                {NavIcon ? <NavIcon aria-hidden="true" className="h-4 w-4" /> : null}
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <ThemeToggle />
          <Link
            href="/contact"
            className="button-lift inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-deep-navy hover:bg-pure-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Work with me
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex items-center gap-2 xl:hidden sm:gap-3">
          <ThemeToggle />
          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((current) => !current)}
            className="button-lift flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {isMenuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!isMenuOpen}
        className="motion-mobile-menu cre8iq-glass mt-3 rounded-[1.5rem] p-3 xl:hidden"
      >
        <div className="grid gap-2">
          {siteConfig.navLinks.map((link) => {
            const isActive = isActiveLink(pathname, link.href);
            const NavIcon = navIcons[link.href as keyof typeof navIcons];

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex items-center gap-3 rounded-2xl px-4 py-3 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isActive
                    ? "bg-surface text-foreground"
                    : "text-muted hover:bg-surface hover:text-foreground"
                }`}
              >
                {NavIcon ? <NavIcon aria-hidden="true" className="h-5 w-5" /> : null}
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
