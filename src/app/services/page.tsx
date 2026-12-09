import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Layers3,
  Palette,
  PackageCheck,
  RefreshCw,
  Rocket,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { getServices } from "@/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Cre8iq services across graphic design, UI/UX product design, and web development.",
  alternates: {
    canonical: "/services",
  },
};

const serviceIcons = {
  "graphic-design": Palette,
  "ui-ux-product-design": Layers3,
  "web-development": Code2,
};

const supportCards = [
  {
    eyebrow: "Best fit",
    title: "Launching something new",
    description:
      "Brand visuals, product screens, and a web presence can be shaped together from the beginning.",
    icon: Rocket,
  },
  {
    eyebrow: "Also useful for",
    title: "Refining an existing brand",
    description:
      "I can help tighten visuals, improve interface clarity, or rebuild a page that no longer represents the work well.",
    icon: RefreshCw,
  },
  {
    eyebrow: "Output",
    title: "Work that is ready to use",
    description:
      "The goal is not just a pretty presentation. It is a practical design or build that can support the next step.",
    icon: PackageCheck,
  },
];

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-6 pb-20 pt-16 sm:px-10 lg:px-14 lg:pt-20">
        <div className="grid gap-8 border-b border-border pb-10 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Services <span aria-hidden="true" className="px-2 text-muted">/</span>
              {services.length.toString().padStart(2, "0")} capabilities
            </p>
            <h1 className="mt-5 max-w-4xl font-heading text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl md:text-6xl">
              Design and technology,
              <br />
              <span className="text-muted">working together.</span>
            </h1>
          </div>
          <p className="max-w-xl text-base leading-8 text-muted md:justify-self-end md:text-lg">
            Cre8iq connects visual design, product thinking, and frontend
            execution. Each service is shaped around a clear goal and delivered
            with care for the details people use.
          </p>
        </div>

        <div className="mt-12 border-t border-border">
          {services.map((service, index) => {
            const ServiceIcon =
              serviceIcons[service.slug as keyof typeof serviceIcons] || Sparkles;

            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group block border-b border-border py-9 transition-colors hover:bg-surface/45 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:py-11"
              >
                <div className="grid gap-8 px-1 sm:px-3 md:grid-cols-[0.8fr_1.2fr] md:gap-10 lg:gap-14">
                  <div>
                    <div className="flex items-center gap-3 text-accent">
                      <span className="font-heading text-sm font-semibold">
                        {String(index + 1).padStart(2, "0")}
                        <span className="px-1 text-muted">/</span>
                        {String(services.length).padStart(2, "0")}
                      </span>
                      <span className="h-px w-8 bg-border" />
                      <ServiceIcon aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      {service.eyebrow}
                    </p>
                    <h2 className="mt-2 font-heading text-3xl font-semibold tracking-[-0.025em] transition-colors group-hover:text-accent sm:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 max-w-xl text-base leading-7 text-muted">
                      {service.description}
                    </p>
                    <p className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-strong transition-colors group-hover:text-foreground dark:text-accent">
                      Explore service
                      <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </p>
                  </div>

                  <div className="grid gap-7 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        Deliverables
                      </p>
                      <ul className="mt-4 grid gap-3">
                        {service.deliverables.map((deliverable) => (
                          <li
                            key={deliverable}
                            className="flex gap-3 text-sm leading-6 text-foreground sm:text-base"
                          >
                            <CheckCircle2
                              aria-hidden="true"
                              className="mt-1 h-4 w-4 shrink-0 text-accent"
                            />
                            <span>{deliverable}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        How it moves
                      </p>
                      <ol className="mt-4 grid gap-3">
                        {service.process.map((step, stepIndex) => (
                          <li
                            key={step}
                            className="flex gap-3 text-sm leading-6 text-muted sm:text-base"
                          >
                            <span className="font-heading text-xs font-semibold text-accent">
                              {String(stepIndex + 1).padStart(2, "0")}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-18 sm:px-10 lg:grid-cols-3 lg:px-14">
          {supportCards.map((card) => {
            const CardIcon = card.icon;

            return (
              <div
                key={card.title}
                className="border-t border-border pt-5"
              >
                <CardIcon aria-hidden="true" className="h-7 w-7 text-accent" />
                <p className="mt-5 text-base font-semibold text-accent-strong dark:text-accent">
                  {card.eyebrow}
                </p>
                <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight">
                  {card.title}
                </h2>
                <p className="mt-4 text-base leading-7 text-muted">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBand
        eyebrow="Need help choosing?"
        title="Tell me where the brand or product feels stuck, and I will help point the work in the right direction."
        description="You can start with the problem, the goal, or the kind of output you need. The first step is getting the scope clear."
        primaryHref="/contact"
        primaryLabel="Discuss a project"
        secondaryHref="/portfolio"
        secondaryLabel="See selected work"
      />
    </>
  );
}
