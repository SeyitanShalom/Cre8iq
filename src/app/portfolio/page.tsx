import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PortfolioBrowser } from "@/components/portfolio-browser";
import { getPortfolioProjects } from "@/content";
import {
  getProjectCategories,
  getProjectServices,
} from "@/content/local-content";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore selected Cre8iq projects across design, product, and web development.",
  alternates: {
    canonical: "/portfolio",
  },
};

export default async function PortfolioPage() {
  const projects = await getPortfolioProjects();

  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-6 pb-20 pt-16 sm:px-10 lg:px-14 lg:pt-20">
        <div className="grid gap-8 border-b border-border pb-10 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Portfolio <span aria-hidden="true" className="px-2 text-muted">/</span>
              {projects.length.toString().padStart(2, "0")} projects
            </p>
            <h1 className="mt-5 max-w-4xl font-heading text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl md:text-6xl">
              Selected work,
              <br />
              made with <span className="text-muted">intention.</span>
            </h1>
          </div>
          <p className="max-w-xl text-base leading-8 text-muted md:justify-self-end md:text-lg">
            Work across brand visuals, product design, and web development. Browse
            by discipline or service, then open a project to explore its details.
          </p>
        </div>

        <PortfolioBrowser
          projects={projects}
          categories={getProjectCategories(projects)}
          services={getProjectServices(projects)}
        />
      </section>

      <CtaBand
        eyebrow="Have work that needs this kind of presentation?"
        title="Let us shape the next project into something clear, polished, and easy to explore."
        description="A strong project page should make the problem, process, and final direction feel simple to understand."
        primaryHref="/contact"
        primaryLabel="Discuss a project"
        secondaryHref="/services"
        secondaryLabel="Explore services"
      />
    </>
  );
}
