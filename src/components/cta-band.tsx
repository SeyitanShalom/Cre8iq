"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

type CtaBandProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function CtaBand({
  eyebrow,
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: CtaBandProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const revealItems = gsap.utils.toArray<HTMLElement>(
      "[data-cta-reveal]",
      section,
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(revealItems, { autoAlpha: 1, y: 0 });
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        revealItems,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
        },
      );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="cta-section relative overflow-hidden border-t border-border text-foreground"
    >
      <div className="cta-panel relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-7 py-12 sm:px-10 sm:py-14 lg:grid-cols-[1fr_auto] lg:items-center lg:px-14">
        <div data-cta-reveal className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            {/* <span aria-hidden="true" className="h-px w-7 bg-accent" /> */}
            {eyebrow}
          </p>
          <h2 className="mt-5 max-w-4xl font-heading text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted md:text-lg">
            {description}
          </p>
          {secondaryHref && secondaryLabel ? (
            <div className="mt-8">
              <Link
                href={secondaryHref}
                className="cta-secondary button-lift inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-base font-semibold text-foreground hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
                {secondaryLabel}
              </Link>
            </div>
          ) : null}
        </div>
        <div data-cta-reveal className="flex flex-col items-start gap-4 lg:items-center">
          <Link
            href={primaryHref}
            className="cta-primary group relative inline-flex min-h-16 items-center justify-between gap-8 overflow-hidden rounded-full px-7 py-4 text-base font-semibold text-deep-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:min-w-64"
          >
            <span className="cta-primary__label relative z-10">
              {primaryLabel}
            </span>
            <span className="cta-primary__icon relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-deep-navy/10 transition-colors duration-300 group-hover:bg-deep-navy group-hover:text-accent">
              <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
