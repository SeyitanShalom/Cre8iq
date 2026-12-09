"use client";

import { Filter, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/project-card";
import type { PortfolioProject } from "@/content";

const allFilter = "All";

type PortfolioBrowserProps = {
  projects: PortfolioProject[];
  categories: string[];
  services: string[];
};

export function PortfolioBrowser({
  projects,
  categories,
  services,
}: PortfolioBrowserProps) {
  const [activeCategory, setActiveCategory] = useState(allFilter);
  const [activeService, setActiveService] = useState(allFilter);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const categoryMatches =
        activeCategory === allFilter || project.category === activeCategory;
      const serviceMatches =
        activeService === allFilter || project.services.includes(activeService);

      return categoryMatches && serviceMatches;
    });
  }, [activeCategory, activeService, projects]);

  const caseStudyCount = projects.filter(
    (project) => project.format === "Case study",
  ).length;
  const hasActiveFilters =
    activeCategory !== allFilter || activeService !== allFilter;

  return (
    <div className="mt-8">
      <div className="grid gap-6 border-b border-border pb-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <FilterGroup
          label="Discipline"
          options={[allFilter, ...categories]}
          value={activeCategory}
          onChange={setActiveCategory}
        />

        <div className="flex flex-wrap items-end gap-4 sm:gap-6">
          <label className="grid min-w-52 gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            Service
            <select
              value={activeService}
              onChange={(event) => setActiveService(event.target.value)}
              className="min-h-11 rounded-md border border-border bg-background px-3 text-sm font-medium normal-case tracking-normal text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {[allFilter, ...services].map((service) => (
                <option key={service} value={service}>
                  {service === allFilter ? "All services" : service}
                </option>
              ))}
            </select>
          </label>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={() => {
                setActiveCategory(allFilter);
                setActiveService(allFilter);
              }}
              className="button-lift inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border px-4 text-sm font-semibold text-foreground hover:border-accent hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:hover:text-accent"
            >
              <X aria-hidden="true" className="h-4 w-4" />
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 py-5 text-sm sm:flex-row sm:items-center">
        <p className="font-semibold text-muted" aria-live="polite">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-muted">
          <span>{caseStudyCount} case studies</span>
          <span>{categories.length} disciplines</span>
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {filteredProjects.map((project, index) => {
            return (
              <ProjectCard
                key={project.slug}
                project={project}
                featured={index === 0}
              />
            );
          })}
        </div>
      ) : (
        <div className="motion-soft mt-6 rounded-lg border border-border bg-surface p-8">
          <h2 className="font-heading text-2xl font-semibold">
            No projects match those filters yet.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            Clear one filter to browse the current projects.
          </p>
        </div>
      )}
    </div>
  );
}

function FilterGroup({
  className,
  label,
  options,
  value,
  onChange,
}: {
  className?: string;
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className={className}>
      <div className="flex items-center gap-2">
        <Filter aria-hidden="true" className="h-4 w-4 text-accent" />
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          {label}
        </p>
      </div>
      <div
        role="group"
        aria-label={`Filter projects by ${label.toLowerCase()}`}
        className="mt-3 flex flex-wrap gap-2"
      >
        {options.map((option) => {
          const isActive = option === value;

          return (
            <button
              key={option}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(option)}
              className={`button-lift min-h-10 rounded-md border px-4 text-left text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                isActive
                  ? "border-accent bg-accent text-deep-navy"
                  : "border-border bg-transparent text-muted hover:border-accent hover:text-foreground"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
