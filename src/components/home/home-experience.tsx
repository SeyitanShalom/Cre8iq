"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Layers3,
  PackageCheck,
  Palette,
  PencilRuler,
  Quote,
  SearchCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ProjectVisual } from "@/components/project-visual";
import type { HomePageContent, PortfolioProject } from "@/content";

type HomeExperienceProps = {
  home: HomePageContent;
};

const serviceIcons = {
  "graphic-design": Palette,
  "ui-ux-product-design": Layers3,
  "web-development": Code2,
};

const processIcons = [SearchCheck, PencilRuler, Sparkles, PackageCheck];

export function HomeExperience({ home }: HomeExperienceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const testimonialRef = useRef<HTMLDivElement>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const headlineLines = useMemo(
    () => splitIntoLines(home.heroHeadline, 3),
    [home.heroHeadline],
  );
  const manifestoWords = useMemo(
    () =>
      `${home.heroSubtext} Three connected ways I help brands look and work better. A clear creative path keeps the final work focused.`
        .split(" ")
        .filter(Boolean),
    [home.heroSubtext],
  );
  const activeQuote = home.featuredTestimonials[activeTestimonial];
  const spotlightProject = home.featuredProjects[0];

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(root.querySelectorAll("[data-gsap-initial]"), {
        autoAlpha: 1,
        y: 0,
      });
      return;
    }

    let cleanupMouse: (() => void) | undefined;
    const context = gsap.context(() => {
      const heroLines = gsap.utils.toArray<HTMLElement>("[data-hero-line]");
      const heroCopy = gsap.utils.toArray<HTMLElement>("[data-hero-copy]");

      gsap.set(heroLines, { yPercent: 120, rotate: 2 });
      gsap.set(heroCopy, { autoAlpha: 0, y: 24 });

      gsap
        .timeline({ delay: 0.18 })
        .to(
          heroLines,
          {
            yPercent: 0,
            rotate: 0,
            duration: 1.25,
            stagger: 0.09,
            ease: "expo.out",
          },
        )
        .to(
          heroCopy,
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            stagger: 0.08,
            ease: "power3.out",
          },
          "-=0.55",
        );

      const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

      if (hasFinePointer) {
        const lineMovers = heroLines.map((line, index) => {
          const duration = 0.44 + index * 0.04;

          return {
            x: gsap.quickTo(line, "x", { duration, ease: "power2.out" }),
            y: gsap.quickTo(line, "y", { duration, ease: "power2.out" }),
          };
        });
        let latestX = 0;
        let latestY = 0;
        let pointerFrame = 0;

        const handleMouseMove = (event: MouseEvent) => {
          latestX = (event.clientX / window.innerWidth - 0.5) * 16;
          latestY = (event.clientY / window.innerHeight - 0.5) * 7;

          if (pointerFrame) {
            return;
          }

          pointerFrame = window.requestAnimationFrame(() => {
            pointerFrame = 0;

            lineMovers.forEach((mover, index) => {
              const depth = 1 - index * 0.08;

              mover.x(latestX * depth);
              mover.y(latestY * depth);
            });
          });
        };

        window.addEventListener("mousemove", handleMouseMove);
        cleanupMouse = () => {
          if (pointerFrame) {
            window.cancelAnimationFrame(pointerFrame);
          }

          window.removeEventListener("mousemove", handleMouseMove);
        };
      }

      gsap.to("[data-manifesto-word]", {
        color: "var(--foreground)",
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-manifesto]",
          start: "top 78%",
          end: "bottom 48%",
          scrub: 1,
        },
      });

      gsap.utils
        .toArray<HTMLElement>("[data-home-reveal]")
        .forEach((element, index) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 36 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              delay: Math.min(index * 0.03, 0.18),
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 84%",
                once: true,
              },
            },
          );
        });

      gsap.utils.toArray<HTMLElement>("[data-counter-value]").forEach((el) => {
        const rawValue = el.dataset.counterValue || el.textContent || "0";
        const match = rawValue.match(/\d+/);

        if (!match) {
          return;
        }

        const target = Number(match[0]);
        const paddedLength = match[0].startsWith("0") ? match[0].length : 0;
        const counter = { value: 0 };

        gsap.to(counter, {
          value: target,
          duration: 2.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            const current = Math.ceil(counter.value)
              .toString()
              .padStart(paddedLength, "0");
            el.textContent = rawValue.replace(/\d+/, current);
          },
        });
      });
    }, root);

    return () => {
      cleanupMouse?.();
      context.revert();
    };
  }, []);

  useEffect(() => {
    if (home.featuredTestimonials.length < 2) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveTestimonial(
        (current) => (current + 1) % home.featuredTestimonials.length,
      );
    }, 6200);

    return () => window.clearInterval(interval);
  }, [home.featuredTestimonials.length]);

  useEffect(() => {
    const quote = testimonialRef.current;

    if (!quote || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.fromTo(
      quote,
      { autoAlpha: 0, y: 14 },
      { autoAlpha: 1, y: 0, duration: 0.72, ease: "power3.out" },
    );
  }, [activeTestimonial]);

  return (
    <div ref={rootRef} className="text-foreground">
      <section className="relative flex min-h-screen items-center overflow-hidden px-6 pb-14 pt-32 sm:px-10 lg:px-14">
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-12rem)] w-full max-w-7xl flex-col justify-between">
          <div>
            <div data-hero-copy className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold uppercase text-muted">
                {home.announcement || home.heroEyebrow}
              </span>
              <span className="h-px w-10 bg-accent" />
              <span className="text-sm text-muted">Available for remote projects</span>
            </div>

            <h1 className="mt-10 max-w-5xl font-heading text-4xl font-semibold leading-[1.04] sm:text-5xl md:text-6xl">
              {headlineLines.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-4">
                  <span
                    data-hero-line
                    className={`block will-change-transform ${
                      index === 1 ? "text-muted" : ""
                    }`}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          <div className="grid gap-10 pt-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div data-hero-copy>
              <p className="max-w-2xl text-base leading-8 text-muted md:text-lg">
                {home.heroSubtext}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={home.primaryCtaLink}
                  className="button-lift inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 text-base font-semibold text-deep-navy hover:bg-surface-strong hover:text-pure-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {home.primaryCtaText}
                  <ArrowRight aria-hidden="true" className="h-5 w-5" />
                </Link>
                <Link
                  href={home.secondaryCtaLink}
                  className="button-lift inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-7 text-base font-semibold text-foreground hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <BriefcaseBusiness aria-hidden="true" className="h-5 w-5" />
                  {home.secondaryCtaText}
                </Link>
              </div>
            </div>

            <div
              data-hero-copy
              className="grid gap-4 sm:grid-cols-3 lg:justify-self-end"
            >
              {home.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-t border-border pt-5 text-left"
                >
                  <p className="font-heading text-3xl font-semibold text-accent md:text-4xl">
                    <span data-counter-value={stat.value}>
                      {stat.value}
                    </span>
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        data-manifesto
        className="relative overflow-hidden border-t border-border px-6 py-24 sm:px-10 md:py-32 lg:px-14"
      >
        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <p className="mb-12 text-xs font-semibold uppercase text-muted">
            Manifesto
          </p>
          <p className="cre8iq-word-idle flex flex-wrap justify-center gap-x-3 gap-y-3 font-heading text-2xl leading-tight sm:text-3xl md:text-4xl">
            {manifestoWords.map((word, index) => (
              <span key={`${word}-${index}`} data-manifesto-word>
                {word}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-border px-6 py-24 sm:px-10 md:py-32 lg:px-14">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div
            data-home-reveal
            className="grid gap-5 md:grid-cols-[0.85fr_1.15fr] md:items-end"
          >
            <p className="text-sm font-semibold text-accent">Design principles</p>
            <h2 className="max-w-3xl font-heading text-3xl font-semibold leading-tight sm:text-4xl">
              Good creative work should feel clear, considered, and useful.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
            {[
              {
                title: "Clarity",
                description:
                  "Start with what people need to understand and do, then make the next step feel natural.",
              },
              {
                title: "Character",
                description:
                  "Give every brand and product a point of view that feels distinctive and intentional.",
              },
              {
                title: "Care",
                description:
                  "Sweat the details so the finished work feels polished, responsive, and ready to use.",
              },
            ].map((principle, index) => (
              <article
                key={principle.title}
                data-home-reveal
                className="border-t border-border pt-5"
              >
                <p className="font-heading text-sm font-semibold text-accent">
                  0{index + 1}
                </p>
                <h3 className="mt-5 font-heading text-2xl font-semibold">
                  {principle.title}
                </h3>
                <p className="mt-3 max-w-sm text-base leading-7 text-muted">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="services"
        className="relative overflow-hidden border-t border-border px-6 py-24 sm:px-10 md:py-32 lg:px-14"
      >
        <div className="relative z-10 mx-auto max-w-7xl">
          <div data-home-reveal className="max-w-3xl">
            <p className="text-sm font-semibold text-accent">Services</p>
            <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
              Three connected ways I help brands look and work better.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {home.featuredServices.map((service, index) => {
              const ServiceIcon =
                serviceIcons[service.slug as keyof typeof serviceIcons] || Sparkles;

              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  data-home-reveal
                  className="cre8iq-glass-card group relative min-h-80 rounded-lg p-6 transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <p className="cre8iq-faint-text font-heading text-4xl transition-colors duration-500 group-hover:text-accent">
                          0{index + 1}
                        </p>
                        <span className="grid h-12 w-12 place-items-center rounded-md border border-border bg-background/40 text-accent transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-deep-navy">
                          <ServiceIcon aria-hidden="true" className="h-6 w-6" />
                        </span>
                      </div>
                      <p className="mt-8 text-sm font-semibold text-accent">
                        {service.eyebrow}
                      </p>
                      <h3 className="mt-4 font-heading text-2xl font-semibold">
                        {service.title}
                      </h3>
                    </div>
                    <div>
                      <div className="mb-6 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
                      <p className="text-base leading-7 text-muted transition-colors duration-500 group-hover:text-foreground">
                        {service.summary}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="work"
        className="relative overflow-hidden border-t border-border px-6 py-24 sm:px-10 md:py-32 lg:px-14"
      >
        <div className="relative z-10 mx-auto max-w-7xl">
          <div
            data-home-reveal
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-accent">Featured work</p>
              <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
                A sample of the kind of work Cre8iq is built to hold.
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="button-lift inline-flex min-h-12 items-center justify-center rounded-full border border-border px-6 text-base font-semibold text-foreground hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              See portfolio
            </Link>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            {spotlightProject ? (
              <div data-home-reveal className="lg:sticky lg:top-28 lg:self-start">
                <ProjectVisual
                  title={spotlightProject.title}
                  category={spotlightProject.category}
                  accent={spotlightProject.accent}
                  visual={spotlightProject.visual}
                  imageUrl={spotlightProject.imageUrl}
                  imageAlt={spotlightProject.imageAlt}
                  imageWidth={spotlightProject.imageWidth}
                  imageHeight={spotlightProject.imageHeight}
                  priority
                />
              </div>
            ) : null}

            <div data-home-reveal className="border-t border-border">
              {home.featuredProjects.map((project, index) => (
                <WorkRow key={project.slug} project={project} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-border px-6 py-24 sm:px-10 md:py-32 lg:px-14">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div data-home-reveal className="max-w-3xl">
            <p className="text-sm font-semibold text-accent">My process</p>
            <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
              A clear creative path keeps the final work focused.
            </h2>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {home.processSteps.map((step, index) => {
              const ProcessIcon = processIcons[index] || Sparkles;

              return (
                <article
                  key={step.title}
                  data-home-reveal
                  className="cre8iq-glass-card rounded-lg p-6 transition-colors duration-500"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-heading text-3xl font-semibold text-accent">
                      0{index + 1}
                    </p>
                    <span className="grid h-11 w-11 place-items-center rounded-md border border-border bg-background/40 text-accent">
                      <ProcessIcon aria-hidden="true" className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-2xl font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-muted">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {activeQuote ? (
        <section className="relative overflow-hidden border-t border-border px-6 py-24 sm:px-10 md:py-32 lg:px-14">
          <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
            <div data-home-reveal>
              <p className="text-sm font-semibold text-accent">Testimonials</p>
              <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight">
                Early proof points for the kind of client experience I want
                Cre8iq to stand for.
              </h2>
            </div>
            <div
              data-home-reveal
              className="cre8iq-glass-card rounded-lg p-7 sm:p-10"
            >
              <div ref={testimonialRef}>
                <Quote aria-hidden="true" className="mb-6 h-9 w-9 text-accent" />
                <blockquote className="font-heading text-2xl leading-tight text-foreground sm:text-3xl">
                  &ldquo;{activeQuote.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8">
                  <p className="text-lg font-semibold text-foreground">
                    {activeQuote.name}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {activeQuote.role}
                  </p>
                </figcaption>
              </div>

              {home.featuredTestimonials.length > 1 ? (
                <div className="mt-8 flex gap-3">
                  {home.featuredTestimonials.map((testimonial, index) => (
                    <button
                      key={testimonial.name}
                      type="button"
                      aria-label={`Show testimonial from ${testimonial.name}`}
                      onClick={() => setActiveTestimonial(index)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        activeTestimonial === index
                          ? "w-8 bg-accent"
                          : "w-2.5 bg-surface-strong hover:bg-accent"
                      }`}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}

function WorkRow({
  project,
  index,
}: {
  project: PortfolioProject;
  index: number;
}) {
  return (
    <Link
      href={`/portfolio/${project.slug}`}
      data-cursor="interactive"
      className="group relative grid gap-4 overflow-hidden border-b border-border py-7 transition-colors duration-500 hover:bg-surface md:grid-cols-[4rem_1fr_0.7fr_4rem] md:items-center md:px-4"
    >
      <div className="absolute inset-0 translate-y-full bg-gradient-to-r from-gradient-teal/0 via-gradient-teal/10 to-gradient-teal/0 transition-transform duration-500 group-hover:translate-y-0" />
      <span className="relative z-10 text-sm font-semibold text-muted transition-colors duration-500 group-hover:text-foreground">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="relative z-10 font-heading text-2xl font-semibold text-foreground transition-all duration-500 group-hover:translate-x-3 group-hover:text-accent md:text-4xl">
        {project.title}
      </h3>
      <p className="relative z-10 text-base leading-7 text-muted transition-colors duration-500 group-hover:text-foreground">
        {project.category}
      </p>
      <span className="relative z-10 text-sm font-semibold text-muted transition-colors duration-500 group-hover:text-foreground">
        <span className="inline-flex items-center gap-2">
          {project.year}
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </span>
      </span>
    </Link>
  );
}

function splitIntoLines(text: string, desiredLines: number) {
  const words = text.split(" ").filter(Boolean);
  const lines: string[] = [];
  const wordsPerLine = Math.ceil(words.length / desiredLines);

  for (let index = 0; index < desiredLines; index += 1) {
    const line = words
      .slice(index * wordsPerLine, (index + 1) * wordsPerLine)
      .join(" ");

    if (line) {
      lines.push(line);
    }
  }

  return lines.length ? lines : [text];
}
