import { cache } from "react";
import {
  getRelatedProjects as getLocalRelatedProjects,
  homepageStats,
  processSteps,
  portfolioProjects,
  services,
  type HomepageStat,
  type PortfolioProject,
} from "@/content/local-content";

export * from "@/content/local-content";

export type SiteService = (typeof services)[number];

export type HomePageContent = {
  announcement?: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubtext: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  stats: HomepageStat[];
  processSteps: typeof processSteps;
  featuredProjects: PortfolioProject[];
  featuredServices: SiteService[];
};

const homeText = {
  heroEyebrow: "Brand & Product Design, Web Development",
  heroHeadline: "Thoughtful design. Functional digital experiences.",
  heroSubtext:
    "Cre8iq brings intentional visual design and practical technology together to make brands, products, and websites feel clearer, more distinctive, and ready to work.",
  primaryCtaText: "View selected work",
  primaryCtaLink: "/portfolio",
  secondaryCtaText: "Start a project",
  secondaryCtaLink: "/contact",
};

const homeFeaturedProjectSlugs = [
  "bankers-cup",
  "johnvents-apex-league-graphics",
  "smart-factory-website-design",
];

export const getPortfolioProjects = cache(async function getPortfolioProjects() {
  return portfolioProjects;
});

export const getProject = cache(async function getProject(slug: string) {
  const projects = await getPortfolioProjects();

  return projects.find((project) => project.slug === slug);
});

export const getRelatedProjects = cache(async function getRelatedProjects(
  project: PortfolioProject,
  count = 2,
) {
  return getLocalRelatedProjects(project, count);
});

export const getServices = cache(async function getServices() {
  return services;
});

export const getService = cache(async function getService(slug: string) {
  const serviceItems = await getServices();

  return serviceItems.find((service) => service.slug === slug);
});

export const getHomePageContent = cache(async function getHomePageContent(): Promise<HomePageContent> {
  const [projects, serviceItems] = await Promise.all([
    getPortfolioProjects(),
    getServices(),
  ]);

  return {
    ...homeText,
    stats: homepageStats.map((stat) =>
      stat.label === "Selected projects"
        ? { ...stat, value: String(projects.length).padStart(2, "0") }
        : stat,
    ),
    processSteps,
    featuredProjects: getHomeFeaturedProjects(projects),
    featuredServices: getFeaturedItems(serviceItems, 3),
  };
});

function getHomeFeaturedProjects(projects: readonly PortfolioProject[]) {
  return homeFeaturedProjectSlugs.flatMap((slug) => {
    const project = projects.find((item) => item.slug === slug);
    return project ? [project] : [];
  });
}

function getFeaturedItems<T>(items: readonly T[], count: number) {
  const featured = items.filter(
    (item) => Boolean((item as { featured?: boolean }).featured),
  );

  return (featured.length ? featured : items).slice(0, count);
}
