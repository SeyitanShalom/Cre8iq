import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { processSteps, tools } from "@/content/local-content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about the personal creative direction behind Cre8iq and the design approach shaping the portfolio.",
  alternates: {
    canonical: "/about",
  },
};

const strengths = [
  {
    title: "Visual taste",
    description:
      "I care about the mood, hierarchy, spacing, and finish that make a brand feel more deliberate.",
  },
  {
    title: "Product clarity",
    description:
      "I think through how people move, decide, scan, and understand a digital experience.",
  },
  {
    title: "Build awareness",
    description:
      "I design with implementation in mind so the final website can feel close to the intended direction.",
  },
];

const philosophy = [
  {
    title: "Design with direction",
    description:
      "Every visual choice should support a clearer message, a better first impression, or a smoother user decision.",
  },
  {
    title: "Development with taste",
    description:
      "The build should protect the design quality while staying fast, responsive, and easy to keep improving.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-6 pb-16 pt-20 sm:px-10 sm:pb-20 sm:pt-28 lg:px-14 lg:pt-32">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-strong dark:text-accent">
              About Cre8iq
            </p>
            <h1 className="mt-6 max-w-4xl font-heading text-5xl font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
              Thoughtful design. Useful technology.
            </h1>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-muted lg:pb-2">
            Cre8iq is my personal creative space for work that feels thoughtful,
            useful, and refined. I work across graphic design, UI/UX product
            design, and web development, bringing the brand, the experience,
            and the build into the same conversation.
          </p>
        </div>
      </section>

      <section className="border-y border-border bg-surface/45">
        <div className="mx-auto w-full max-w-7xl px-6 py-14 sm:px-10 sm:py-18 lg:px-14">
          <div className="grid gap-8 sm:grid-cols-3 sm:gap-0">
            {strengths.map((strength, index) => (
              <article
                key={strength.title}
                className="border-t border-border pt-5 sm:px-7 sm:first:pl-0 sm:first:pr-7 sm:last:pr-0"
              >
                <p className="font-heading text-sm font-semibold text-accent-strong dark:text-accent">
                  0{index + 1}
                </p>
                <h2 className="mt-5 font-heading text-2xl font-semibold">
                  {strength.title}
                </h2>
                <p className="mt-3 max-w-sm text-base leading-7 text-muted">
                  {strength.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-18 sm:px-10 sm:py-24 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20 lg:px-14">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-strong dark:text-accent">
            What I bring together
          </p>
          <h2 className="mt-5 max-w-lg font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            Creativity, structure, and frontend thinking.
          </h2>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {philosophy.map((item, index) => (
            <article
              key={item.title}
              className="grid gap-3 py-6 sm:grid-cols-[3rem_1fr] sm:gap-5 sm:py-8"
            >
              <p className="pt-1 font-heading text-sm font-semibold text-accent-strong dark:text-accent">
                0{index + 1}
              </p>
              <div>
                <h3 className="font-heading text-2xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface/45">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-18 sm:px-10 sm:py-24 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20 lg:px-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-strong dark:text-accent">
              Process
            </p>
            <h2 className="mt-5 max-w-md font-heading text-4xl font-semibold leading-tight sm:text-5xl">
              Clear steps. Considered work.
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-muted">
              I like work that moves with calm, clear steps, from understanding
              the need through to a useful handoff.
            </p>
            <a
              href={siteConfig.resumeUrl}
              download
              className="button-lift mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-accent px-6 text-base font-semibold text-deep-navy hover:bg-accent-strong hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Download CV
            </a>
          </div>
          <ol className="divide-y divide-border border-y border-border">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr] sm:gap-5 sm:py-6"
              >
                <p className="pt-1 font-heading text-sm font-semibold text-accent-strong dark:text-accent">
                  0{index + 1}
                </p>
                <div>
                  <h3 className="font-heading text-xl font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-base leading-7 text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-18 sm:px-10 sm:py-24 lg:px-14">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-strong dark:text-accent">
              Tools
            </p>
            <h2 className="mt-5 max-w-md font-heading text-4xl font-semibold leading-tight sm:text-5xl">
              The tools behind the work.
            </h2>
          </div>
          <ul className="grid grid-cols-2 border-l border-t border-border sm:grid-cols-4">
            {tools.map((tool) => (
              <li
                key={tool}
                className="flex min-h-16 items-center border-b border-r border-border px-4 py-3 text-sm font-semibold text-muted sm:px-5"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        eyebrow="Work with me"
        title="Bring a clear idea, rough idea, or messy idea. I can help shape it."
        description="The strongest projects usually start with honest context: what you are building, who it is for, and what needs to feel better."
        primaryHref="/contact"
        primaryLabel="Start a conversation"
        secondaryHref="/portfolio"
        secondaryLabel="View work"
      />
    </>
  );
}
