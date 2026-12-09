import type { Metadata } from "next";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Cre8iq for graphic design, UI/UX product design, and web development work.",
  alternates: {
    canonical: "/contact",
  },
};

const projectTypes = [
  "Brand identity or social design",
  "Website design and frontend build",
  "Product interface or app design",
  "Portfolio, landing page, or creative direction",
];

export default function ContactPage() {
  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-6 pb-16 pt-20 sm:px-10 sm:pb-20 sm:pt-28 lg:px-14 lg:pt-32">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-strong dark:text-accent">
              Contact
            </p>
            <h1 className="mt-6 max-w-4xl font-heading text-5xl font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
              Let&apos;s make the next idea clearer.
            </h1>
          </div>
          <div>
            <p className="max-w-xl text-lg leading-8 text-muted">
              Have a project, opportunity, or collaboration in mind? Send the
              context, the goal, and any timeline you already have. I will
              respond with the clearest next step.
            </p>
            <a
              href={siteConfig.resumeUrl}
              download
              className="button-lift mt-7 inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 text-sm font-semibold text-foreground hover:border-accent hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:hover:text-accent"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              Download CV
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface/45">
        <div className="mx-auto grid w-full max-w-7xl lg:grid-cols-2">
          <a
            href={`mailto:${siteConfig.email}?subject=Project%20Inquiry%20for%20Cre8iq`}
            className="group flex min-h-60 flex-col justify-between border-b border-border p-6 transition-colors hover:bg-accent/5 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent sm:p-10 lg:border-b-0 lg:border-r lg:p-14"
          >
            <span className="flex items-center justify-between">
              <span className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                <Mail aria-hidden="true" className="h-5 w-5 text-accent" />
                Email
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-5 w-5 text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
              />
            </span>
            <span className="mt-10 break-all font-heading text-2xl font-semibold sm:text-3xl">
              {siteConfig.email}
            </span>
          </a>

          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex min-h-60 flex-col justify-between p-6 transition-colors hover:bg-accent/5 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent sm:p-10 lg:p-14"
          >
            <span className="flex items-center justify-between">
              <span className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                <MessageCircle
                  aria-hidden="true"
                  className="h-5 w-5 text-accent"
                />
                WhatsApp
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-5 w-5 text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
              />
            </span>
            <span className="mt-10 font-heading text-2xl font-semibold sm:text-3xl">
              {siteConfig.whatsappDisplay}
            </span>
          </a>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-18 sm:px-10 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-14">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-strong dark:text-accent">
            A good place to start
          </p>
          <h2 className="mt-5 max-w-lg font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            What are you looking to make?
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-muted">
            Share the kind of support you need and what you want the work to
            achieve. A short brief and any useful links are plenty to begin.
          </p>
          <p className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-muted">
            <MapPin aria-hidden="true" className="h-4 w-4 text-accent" />
            {siteConfig.location}
          </p>
        </div>

        <div>
          <ul className="divide-y divide-border border-y border-border">
            {projectTypes.map((type, index) => (
              <li
                key={type}
                className="grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 py-5 sm:gap-5 sm:py-6"
              >
                <span className="font-heading text-sm font-semibold text-accent-strong dark:text-accent">
                  0{index + 1}
                </span>
                <span className="text-base font-medium leading-6 sm:text-lg">
                  {type}
                </span>
                <CheckCircle2
                  aria-hidden="true"
                  className="h-5 w-5 text-accent"
                />
              </li>
            ))}
          </ul>
          <div className="mt-8 flex gap-4 border-l-2 border-accent pl-5">
            <FileText
              aria-hidden="true"
              className="mt-1 h-5 w-5 shrink-0 text-accent"
            />
            <div>
              <h3 className="font-heading text-lg font-semibold">
                Helpful details
              </h3>
              <p className="mt-2 max-w-2xl text-base leading-7 text-muted">
                A short brief, your deadline, the kind of support you need, and
                any links or files that help explain the work.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Ready when you are"
        title="Start with a message. We can shape the details together."
        description="Choose email or WhatsApp and share what you have in mind."
        primaryHref={`mailto:${siteConfig.email}?subject=Project%20Inquiry%20for%20Cre8iq`}
        primaryLabel="Email Cre8iq"
        secondaryHref={siteConfig.whatsappUrl}
        secondaryLabel="Message on WhatsApp"
      />
    </>
  );
}
