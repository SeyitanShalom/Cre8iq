import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { getPortfolioProjects, getService, getServices } from "@/content";

type ServicePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.title,
    description: service.summary || service.description,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | Cre8iq`,
      description: service.summary || service.description,
      url: `/services/${service.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Cre8iq`,
      description: service.summary || service.description,
    },
  };
}

export async function generateStaticParams() {
  const services = await getServices();

  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = await getService(slug);

  if (!service) {
    notFound();
  }

  const projects = await getPortfolioProjects();
  const relatedProjects = projects
    .filter((project) => project.services.includes(service.title))
    .slice(0, 3);

  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-6 pb-16 pt-20 sm:px-10 sm:pb-20 sm:pt-28 lg:px-14 lg:pt-32">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:hover:text-accent"
        >
          <ArrowRight aria-hidden="true" className="h-4 w-4 rotate-180" />
          All services
        </Link>
        <div className="mt-9 grid gap-8 border-b border-border pb-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-strong dark:text-accent">
              {service.eyebrow}
            </p>
            <h1 className="mt-5 font-heading text-5xl font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
              {service.title}
            </h1>
          </div>
          <div>
            <p className="max-w-2xl text-lg leading-8 text-muted">
              {service.description}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-7 text-foreground">
              {service.summary}
            </p>
            <Link
              href="/contact"
              className="button-lift mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-base font-semibold text-deep-navy hover:bg-accent-strong hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Ask about this service
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface/35">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-strong dark:text-accent">
              Deliverables
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
              What this service can include.
            </h2>
            <ol className="mt-8 border-t border-border">
              {service.deliverables.map((deliverable, index) => (
                <li
                  key={deliverable}
                  className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-border py-5"
                >
                  <span className="pt-1 font-heading text-sm font-semibold text-accent-strong dark:text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base font-medium leading-7 sm:text-lg">
                    {deliverable}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-strong dark:text-accent">
              Process
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
              How we move the work forward.
            </h2>
            <ol className="mt-8 border-t border-border">
              {service.process.map((step, index) => (
                <li
                  key={step}
                  className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-border py-5"
                >
                  <span className="pt-1 font-heading text-sm font-semibold text-accent-strong dark:text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base font-medium leading-7 sm:text-lg">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 ? (
        <section className="mx-auto w-full max-w-7xl px-6 py-18 sm:px-10 sm:py-24 lg:px-14">
          <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-strong dark:text-accent">
                Related work
              </p>
              <h2 className="mt-4 font-heading text-4xl font-semibold leading-tight sm:text-5xl">
                Projects connected to this service.
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="button-lift inline-flex min-h-12 items-center justify-center rounded-full border border-border px-6 text-base font-semibold text-foreground hover:border-accent hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:hover:text-accent"
            >
              View all work
            </Link>
          </div>

          <div className="mt-10 grid gap-x-8 lg:grid-cols-3">
            {relatedProjects.map((project, index) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="group border-t border-border py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="flex items-center justify-between text-sm font-semibold text-muted">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:text-accent"
                  />
                </span>
                <p className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-accent-strong dark:text-accent">
                  {project.category}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-semibold">
                  {project.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-muted">
                  {project.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <CtaBand
        eyebrow="Scope the work"
        title={`Need ${service.title.toLowerCase()} support for your next move?`}
        description="Share the goal, audience, timeline, and any existing assets. I will help turn that into a clear creative direction."
        primaryHref="/contact"
        primaryLabel="Start with this service"
        secondaryHref="/services"
        secondaryLabel="Compare services"
      />
    </>
  );
}
