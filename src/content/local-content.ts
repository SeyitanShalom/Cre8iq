export type HomepageStat = {
  value: string;
  label: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatarUrl?: string;
  avatarAlt?: string;
  featured?: boolean;
};

export type SiteService = {
  title: string;
  slug: string;
  eyebrow: string;
  summary: string;
  description: string;
  deliverables: string[];
  process: string[];
  featured?: boolean;
};

export const homepageStats: HomepageStat[] = [
  { value: "03", label: "Core creative disciplines" },
  { value: "10", label: "Selected projects" },
  { value: "01", label: "Personal brand with a focused premium direction" },
];


export const processSteps: ProcessStep[] = [
  {
    title: "Understand",
    description:
      "I start by getting clear on the audience, goal, offer, and visual expectation before touching the design.",
  },
  {
    title: "Shape",
    description:
      "I turn the direction into structure, mood, layouts, flows, and practical creative decisions.",
  },
  {
    title: "Refine",
    description:
      "I polish the work until the final direction feels clear, useful, and visually confident.",
  },
  {
    title: "Deliver",
    description:
      "I prepare the final files, screens, or build so the work is usable beyond the presentation.",
  },
];

export const tools = [
  "Figma",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Local content files",
  "GSAP",
];

export const services: SiteService[] = [
  {
    title: "Graphic Design",
    slug: "graphic-design",
    eyebrow: "Visual identity and brand assets",
    summary:
      "Brand visuals, campaign assets, and polished creative systems for digital-first brands.",
    description:
      "I shape visual identities and everyday brand assets that help a business look intentional across social, digital, and presentation touchpoints.",
    deliverables: [
      "Logo direction and usage rules",
      "Social media graphics",
      "Pitch and presentation design",
      "Campaign and launch visuals",
    ],
    process: [
      "Clarify the brand mood and audience",
      "Create visual directions",
      "Refine the chosen system",
      "Prepare usable final assets",
    ],
  },
  {
    title: "UI/UX Design",
    slug: "ui-ux-product-design",
    eyebrow: "Interfaces and product journeys",
    summary:
      "Clear journeys, refined interfaces, and product thinking for useful digital experiences.",
    description:
      "I design product screens and user flows that make digital experiences easier to understand, easier to trust, and easier to move through.",
    deliverables: [
      "User flows and wireframes",
      "High-fidelity interface designs",
      "Interactive prototypes",
      "Design systems and UI components",
    ],
    process: [
      "Map user goals and content needs",
      "Sketch the flow and structure",
      "Design polished screens",
      "Prototype and refine interactions",
    ],
  },
  {
    title: "Web Development",
    slug: "web-development",
    eyebrow: "Premium responsive websites",
    summary:
      "Responsive websites built with care, performance, and a premium visual finish.",
    description:
      "I build websites that carry the design direction into a fast, responsive, and maintainable experience for real visitors.",
    deliverables: [
      "Responsive website builds",
      "Portfolio and landing pages",
      "Frontend implementation",
      "Local content structures",
    ],
    process: [
      "Plan the site structure",
      "Build reusable sections",
      "Connect content and interactions",
      "Test, polish, and prepare for launch",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Cre8iq brought structure and taste to the visual direction. The final work felt premium without feeling distant.",
    name: "Maya Okafor",
    role: "Founder, Aurelia Studio",
  },
  {
    quote:
      "The interface direction was calm, sharp, and easy to follow. It made the product feel much more trustworthy.",
    name: "Daniel Ibe",
    role: "Product Lead, FluxPay",
  },
  {
    quote:
      "The website concept felt clean and intentional from the first screen. It gave the brand a stronger digital presence.",
    name: "Tomi Adewale",
    role: "Creative Director, Northline",
  },
];

export type ProjectFormat = "Case study" | "Simple project";

export type ProjectVisualType =
  | "brand-system"
  | "dashboard"
  | "website"
  | "social-kit"
  | "mobile-app"
  | "landing-page"
  | "web-application";

export type ProjectGalleryItem = {
  title: string;
  label: string;
  description: string;
  visual: ProjectVisualType;
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
};

export type CaseStudySection = {
  title: string;
  description: string;
  points: string[];
};

export type PortfolioProject = {
  title: string;
  slug: string;
  category: string;
  format: ProjectFormat;
  year: string;
  client: string;
  role: string;
  accent: string;
  visual: ProjectVisualType;
  featured?: boolean;
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  websiteUrl?: string;
  summary: string;
  overview: string;
  challenge: string;
  direction: string;
  outcome: string;
  services: string[];
  tools: string[];
  highlights: string[];
  goals: string[];
  metrics: {
    value: string;
    label: string;
  }[];
  gallery: ProjectGalleryItem[];
  caseStudy?: {
    process: string[];
    solution: string;
    results: string[];
    sections: CaseStudySection[];
  };
  simpleProject?: {
    scope: string;
    deliverables: string[];
    handoff: string[];
  };
  seoTitle?: string;
  seoDescription?: string;
};


export const portfolioProjects: PortfolioProject[] = [
  {
    title: "CrowdLog",
    slug: "crowdlog",
    websiteUrl: "https://crowdlog.netlify.app/",
    category: "Web Development",
    format: "Case study",
    year: "2026",
    client: "Personal Project",
    role: "Full-Stack Development",
    accent: "#00acb5",
    visual: "web-application",
    imageUrl: "/Projects%20Screenshots/Web%20Development/Crowdlog/Screenshot%202026-11-30%20180022.png",
    imageAlt: "CrowdLog attendance workspace showing an event record table and saved events",
    imageWidth: 1920,
    imageHeight: 930,
    summary:
      "A configurable attendance platform that turns uploaded sheets into structured records through template-based setup, OCR extraction, and review workflows.",
    overview:
      "CrowdLog helps event owners create attendance templates for different kinds of events, upload attendance sheets, and review extracted records in one workspace.",
    challenge:
      "Attendance sheets vary between events. The system needs to support different fields without creating a separate database structure for every event, while keeping extracted values reviewable.",
    direction:
      "The app uses reusable event templates and fields, then connects document uploads, OCR extraction, editable record review, and owner or reviewer access in a single workflow.",
    outcome:
      "The current app supports template creation, sheet uploads, OCR-assisted extraction, editable review, event analytics, and CSV or Excel exports.",
    services: ["Web Development"],
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "Prisma",
      "Supabase",
      "PostgreSQL",
    ],
    highlights: [
      "Custom attendance templates with event-specific fields",
      "PDF and image uploads with OCR-assisted extraction",
      "Editable review workspace with owner and reviewer roles",
    ],
    goals: [
      "Support different attendance formats without separate event schemas",
      "Turn uploaded sheets into structured records for review",
      "Give event teams role-based access to their records",
    ],
    metrics: [],
    gallery: [
      {
        title: "Event Setup",
        label: "01 / Event setup",
        description:
          "Create an event, enter its details, and choose the attendance template for its records.",
        visual: "web-application",
        imageUrl: "/Projects%20Screenshots/Web%20Development/Crowdlog/Screenshot%202026-11-30%20175704.png",
        imageAlt: "CrowdLog event setup form with attendance template options",
        imageWidth: 1920,
        imageHeight: 929,
      },
      {
        title: "Document Review",
        label: "02 / OCR workflow",
        description:
          "Uploaded sheets are processed into editable rows that event members can review and approve.",
        visual: "dashboard",
        imageUrl: "/Projects%20Screenshots/Web%20Development/Crowdlog/Screenshot%202026-11-30%20175949.png",
        imageAlt: "CrowdLog OCR review workspace showing an uploaded attendance sheet and extracted records",
        imageWidth: 1920,
        imageHeight: 929,
      },
      {
        title: "Attendance Records",
        label: "03 / Record management",
        description:
          "Review attendance rows and update participant details before exporting event records.",
        visual: "dashboard",
        imageUrl: "/Projects%20Screenshots/Web%20Development/Crowdlog/Screenshot%202026-11-30%20180108.png",
        imageAlt: "CrowdLog attendance records workspace with editable participant details",
        imageWidth: 1920,
        imageHeight: 928,
      },
    ],
    caseStudy: {
      process: [
        "Modelled attendance around events, reusable templates, fields, records, and record values.",
        "Built event setup and document upload workflows.",
        "Connected OCR extraction to editable record review.",
        "Added event membership roles, analytics, and data exports.",
      ],
      solution:
        "A full-stack attendance workspace that connects configurable event templates with document extraction and human review.",
      results: [
        "Event owners can define fields without a separate schema for each event.",
        "Uploaded PDF and image sheets can move through OCR extraction into reviewable records.",
        "Owners and reviewers can manage and review records through role-based access.",
      ],
      sections: [
        {
          title: "Flexible Attendance Templates",
          description:
            "Each event can define its own attendance fields while using the same underlying data model.",
          points: [
            "Custom fields and field types",
            "Required fields and OCR aliases",
            "Reusable event and template structure",
          ],
        },
        {
          title: "Extraction and Review",
          description:
            "OCR turns uploaded attendance sheets into rows that event members can inspect before approval.",
          points: [
            "PDF and image document uploads",
            "OCR extraction with value checks",
            "Editable review, approval, and rejection",
          ],
        },
        {
          title: "Event Team Workspace",
          description:
            "Event access and reporting are organized around owners and reviewers.",
          points: [
            "Owner and reviewer memberships",
            "Review progress and event analytics",
            "CSV and Excel record exports",
          ],
        },
      ],
    },
  },
  {
    title: "Bankers Cup",
    slug: "bankers-cup",
    websiteUrl: "https://www.akurebankerscup.com.ng/",
    category: "Web Development",
    format: "Case study",
    year: "2026",
    client: "Bankers Cup",
    role: "Full-Stack Web Development",
    accent: "#f5c84c",
    visual: "web-application",
    imageUrl: "/Projects%20Screenshots/Web%20Development/Bankers%27%20Cup/Screenshot%202026-11-28%20140132.png",
    imageAlt: "Bankers Cup competition homepage with tournament fixtures and match information",
    imageWidth: 1902,
    imageHeight: 933,
    summary:
      "A competition website and organizer dashboard for a 14-team bankers' football tournament, bringing fixtures, match results, standings, news, and player stats together.",
    overview:
      "The site gives teams and supporters public access to competition information while giving organizers an authenticated dashboard to manage tournament records.",
    challenge:
      "Competition information spans teams, fixtures, match events, standings, and player statistics. The public pages and organizer tools need to use the same competition records.",
    direction:
      "A Next.js website pairs public competition pages with an authenticated admin dashboard. Supabase Postgres stores tournament data, Supabase Auth protects the admin account, and Supabase Storage holds team logos.",
    outcome:
      "Public pages cover teams, fixtures, match details, standings, news, and stats. Organizers manage teams, players, matches, events, and news through the dashboard, with standings and statistics calculated from match data.",
    services: ["Web Development"],
    tools: ["Next.js", "React", "Supabase", "PostgreSQL", "Tailwind CSS"],
    highlights: [
      "Public team, fixture, match, standings, news, and stats pages",
      "Authenticated dashboard for managing competition records",
      "Standings and player statistics calculated from match events",
    ],
    goals: [
      "Make tournament information easy to browse publicly",
      "Give organizers one place to maintain competition records",
      "Keep standings and player statistics connected to match data",
    ],
    metrics: [],
    gallery: [
      {
        title: "Teams",
        label: "01 / Public experience",
        description:
          "Browse participating teams and review their recorded tournament performance.",
        visual: "website",
        imageUrl: "/Projects%20Screenshots/Web%20Development/Bankers%27%20Cup/Screenshot%202026-11-28%20140215.png",
        imageAlt: "Bankers Cup teams page showing participating teams",
        imageWidth: 1901,
        imageHeight: 927,
      },
      {
        title: "Fixture & Match Centre",
        label: "02 / Match management",
        description:
          "Browse completed fixtures and scores, with links to each match's details.",
        visual: "web-application",
        imageUrl: "/Projects%20Screenshots/Web%20Development/Bankers%27%20Cup/Screenshot%202026-11-28%20140248.png",
        imageAlt: "Bankers Cup fixtures page showing completed matches and results",
        imageWidth: 1901,
        imageHeight: 927,
      },
      {
        title: "Player Statistics",
        label: "03 / Competition data",
        description:
          "Top scorers, assists, and clean sheets are ranked from recorded match events.",
        visual: "dashboard",
        imageUrl: "/Projects%20Screenshots/Web%20Development/Bankers%27%20Cup/Screenshot%202026-11-28%20140331.png",
        imageAlt: "Bankers Cup player statistics page showing scorer, assist, and clean-sheet leaders",
        imageWidth: 1900,
        imageHeight: 927,
      },
    ],
    caseStudy: {
      process: [
        "Structured the competition records for teams, players, matches, events, news, and statistics.",
        "Built public routes for fixtures, standings, stats, news, teams, and match details.",
        "Added an authenticated dashboard for organizers to manage tournament information.",
        "Connected Supabase Postgres, Auth, and Storage to the website.",
      ],
      solution:
        "A competition website and admin dashboard organized around the tournament's teams, matches, events, and public information.",
      results: [
        "Public pages cover teams, fixtures, match details, results, standings, news, and player statistics.",
        "The admin console manages teams, players, matches, match events, and news.",
        "Standings and statistics are calculated from match records and tournament rules.",
      ],
      sections: [
        {
          title: "Public Competition Pages",
          description:
            "Teams and supporters can browse the competition across dedicated pages for key tournament information.",
          points: [
            "Fixtures and match details",
            "Standings and player statistics",
            "Team profiles and competition news",
          ],
        },
        {
          title: "Organizer Dashboard",
          description:
            "An authenticated admin console gives organizers tools to maintain the competition records.",
          points: [
            "Team and player management",
            "Match scores and event management",
            "Competition news management",
          ],
        },
        {
          title: "Tournament Rules and Statistics",
          description:
            "Standings and player statistics are derived from recorded match data and the tournament's rules.",
          points: [
            "Group standings and knockout qualification",
            "Goals, assists, and match events",
            "Fair-play ranking for tied teams",
          ],
        },
      ],
    },
  },
  {
    title: "AI-Powered Interview Platform",
    slug: "ai-interview-platform",
    websiteUrl: "https://ai-interview-6x1g.vercel.app/",
    category: "Web Development",
    format: "Case study",
    year: "2026",
    client: "Academic Project",
    role: "Product Design and Full-Stack Development",
    accent: "#00acb5",
    visual: "web-application",
    imageUrl: "/Projects%20Screenshots/Web%20Development/AI-Interview/Screenshot%202026-12-05%20142230.png",
    imageAlt: "InterviewAI homepage introducing its AI-powered interview practice platform",
    imageWidth: 1902,
    imageHeight: 926,
    summary:
      "An AI-powered interview platform that helps candidates practice interviews and enables companies to conduct and assess interviews.",
    overview:
      "The platform is designed to support interview preparation for job seekers while giving companies a structured way to interview candidates and evaluate their responses.",
    challenge:
      "Candidates need accessible interview practice, while companies need a more organized way to conduct interviews and assess applicants.",
    direction:
      "The platform combines an accessible interface with AI-assisted interview workflows, authentication, and structured candidate assessment.",
    outcome:
      "A full-stack product concept focused on interview practice, candidate evaluation, and a streamlined interview experience.",
    services: ["UI/UX Design", "Web Development", "AI Integration"],
    tools: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    highlights: [
      "Candidate interview practice",
      "Company interview workflows",
      "AI-assisted assessment",
    ],
    goals: [
      "Make interview practice more accessible",
      "Help companies organize candidate interviews",
      "Create a clear and intuitive assessment experience",
    ],
    metrics: [],
    gallery: [
      {
        title: "Practice Interview",
        label: "01 / Candidate flow",
        description:
          "Candidates choose a role and session settings before starting an interview practice session.",
        visual: "web-application",
        imageUrl: "/Projects%20Screenshots/Web%20Development/AI-Interview/Screenshot%202026-12-05%20144759.png",
        imageAlt: "InterviewAI practice setup with role, duration, and question settings",
        imageWidth: 1838,
        imageHeight: 969,
      },
      {
        title: "Live Interview",
        label: "02 / Interview experience",
        description:
          "Candidates respond to interview prompts in a recorded, AI-assisted session.",
        visual: "web-application",
        imageUrl: "/Projects%20Screenshots/Web%20Development/AI-Interview/Screenshot%202026-12-05%20145315.png",
        imageAlt:
          "InterviewAI live practice session with an interview prompt and recording controls",
        imageWidth: 1854,
        imageHeight: 970,
      },
      {
        title: "AI Assessment Report",
        label: "03 / AI feedback",
        description:
          "Candidates review their overall score and rubric-based feedback after an interview.",
        visual: "dashboard",
        imageUrl: "/Projects%20Screenshots/Web%20Development/AI-Interview/Screenshot%202026-12-05%20145035.png",
        imageAlt: "InterviewAI assessment report with overall scoring and interview feedback",
        imageWidth: 1855,
        imageHeight: 972,
      },
      {
        title: "Applicant Management",
        label: "04 / Company workflow",
        description:
          "Company teams review incoming applications and move candidates through the hiring process.",
        visual: "web-application",
        imageUrl: "/Projects%20Screenshots/Web%20Development/AI-Interview/Screenshot%202026-12-05%20145531.png",
        imageAlt: "InterviewAI company dashboard showing applicant management",
        imageWidth: 1854,
        imageHeight: 971,
      },
      {
        title: "Interview Kits",
        label: "05 / Structured interviews",
        description: "Hiring teams build reusable interview kits with role-specific questions.",
        visual: "web-application",
        imageUrl: "/Projects%20Screenshots/Web%20Development/AI-Interview/Screenshot%202026-12-05%20145516.png",
        imageAlt: "InterviewAI interview kit library with role-specific question sets",
        imageWidth: 1854,
        imageHeight: 971,
      },
      {
        title: "Hiring Analytics",
        label: "06 / Company insights",
        description:
          "Company dashboards summarize candidate volume, interview completion, and score trends.",
        visual: "dashboard",
        imageUrl: "/Projects%20Screenshots/Web%20Development/AI-Interview/Screenshot%202026-12-05%20145604.png",
        imageAlt: "InterviewAI company analytics dashboard showing candidate and interview metrics",
        imageWidth: 1853,
        imageHeight: 972,
      },
    ],
    caseStudy: {
      process: [
        "Defined the platform's candidate and company use cases.",
        "Planned the application structure and user flows.",
        "Developed the frontend and database integration.",
        "Worked on the AI interview experience and supporting workflows.",
      ],
      solution:
        "A web-based interview platform designed to bring interview practice and company-led candidate assessment into one application.",
      results: [
        "Established a product direction for candidates and companies.",
        "Structured the application around interview-related workflows.",
        "Created a foundation for AI-assisted interview experiences.",
      ],
      sections: [
        {
          title: "Candidate Experience",
          description:
            "The candidate side focuses on interview preparation and navigating interview sessions.",
          points: [
            "Interview practice workflows",
            "Clear navigation between application features",
            "An interface designed around interview preparation",
          ],
        },
        {
          title: "Technical Architecture",
          description:
            "The application uses a modern web stack with a relational database backend.",
          points: [
            "Next.js application architecture",
            "Supabase and PostgreSQL integration",
            "AI interview functionality",
          ],
        },
      ],
    },
  },
  /*
  {
    title: "Johnvents Apex League",
    slug: "johnvents-apex-league",
    category: "Web Development",
    format: "Case study",
    year: "2026",
    client: "Johnvents Apex League",
    role: "Product Design and Web Development",
    accent: "#00acb5",
    visual: "web-application",
    summary:
      "A football competition platform designed to support match information, team records, fixtures, results, and league standings.",
    overview:
      "The platform supports the digital presentation and management of a school football competition, making competition information easier for teams, organizers, and supporters to access.",
    challenge:
      "Managing teams, fixtures, results, and competition records becomes more demanding as a tournament expands across locations and stages.",
    direction:
      "The platform brings competition information into one place, with public-facing pages and administrative tools for managing football data.",
    outcome:
      "A digital platform direction for presenting fixtures, match results, team information, and competition standings.",
    services: [
      "UI/UX Design",
      "Web Development",
      "Sports Platform Development",
    ],
    tools: ["Next.js", "React", "Express.js", "MongoDB", "Tailwind CSS"],
    highlights: [
      "Team and player management",
      "Fixtures and match results",
      "League standings and match details",
    ],
    goals: [
      "Make competition information accessible",
      "Simplify match administration",
      "Maintain organized team and competition records",
    ],
    metrics: [],
    gallery: [
      {
        title: "Competition Homepage",
        label: "01 / Overview",
        description:
          "A central entry point for competition news, fixtures, results, and updates.",
        visual: "website",
      },
      {
        title: "Match Centre",
        label: "02 / Match information",
        description:
          "A match-focused interface for presenting scores, match events, and team information.",
        visual: "dashboard",
      },
      {
        title: "Competition Management",
        label: "03 / Administration",
        description:
          "An administrative interface for organizing competition data and match updates.",
        visual: "web-application",
      },
    ],
    caseStudy: {
      process: [
        "Mapped the competition's information and management requirements.",
        "Planned the public pages and administrative workflows.",
        "Structured the data around teams, players, fixtures, and matches.",
        "Developed the platform architecture and match-management features.",
      ],
      solution:
        "A football management platform that connects public competition pages with structured match and team administration.",
      results: [
        "Defined a central structure for competition information.",
        "Organized key football entities and match records.",
        "Established a foundation for presenting results and standings.",
      ],
      sections: [
        {
          title: "Match Management",
          description:
            "The match centre is designed around the information needed to follow a football match.",
          points: [
            "Fixtures and match scheduling",
            "Scores and match events",
            "Team lineups and match details",
          ],
        },
        {
          title: "Competition Data",
          description:
            "Structured competition records support the presentation of teams and standings.",
          points: [
            "Team and player records",
            "Match results",
            "League table information",
          ],
        },
      ],
    },
  },
  */
  {
    title: "Airline Travel App",
    slug: "airline-travel-app",
    category: "UI/UX Design",
    format: "Case study",
    year: "2025",
    client: "SIWES Project",
    role: "UI/UX Designer",
    accent: "#00acb5",
    visual: "mobile-app",
    imageUrl:
      "/Projects%20Screenshots/UIUX%20Design/Airline%20Travel%20App/Check%20In.png",
    imageAlt: "Airline travel app check-in screen",
    summary:
      "An airline app concept exploring digital check-in, boarding passes, luggage tracking, and flight notifications.",
    overview:
      "The airline app project explored how key travel activities could be organized within a single mobile experience, from checking in to receiving flight updates.",
    challenge:
      "Travellers need access to important flight information and travel tasks without navigating disconnected experiences.",
    direction:
      "The design focused on organizing essential travel actions and making flight-related information accessible through mobile screens.",
    outcome:
      "A travel app design project covering important stages of the passenger journey.",
    services: ["UI/UX Design", "Mobile App Design", "User Flow Design"],
    tools: ["Figma", "FigJam"],
    highlights: [
      "Digital check-in",
      "Boarding pass experience",
      "Luggage tracking concept",
      "Flight notifications",
    ],
    goals: [
      "Simplify access to check-in",
      "Make boarding information easy to find",
      "Present luggage and flight updates clearly",
    ],
    metrics: [],
    gallery: [
      {
        title: "Digital Check-In",
        label: "01 / Passenger journey",
        description: "A screen for completing the passenger check-in flow.",
        visual: "mobile-app",
        imageUrl:
          "/Projects%20Screenshots/UIUX%20Design/Airline%20Travel%20App/Check%20In.png",
        imageAlt: "Airline travel app digital check-in screen",
      },
      {
        title: "Document Scan",
        label: "02 / Travel documents",
        description: "A document scanning step in the passenger journey.",
        visual: "mobile-app",
        imageUrl:
          "/Projects%20Screenshots/UIUX%20Design/Airline%20Travel%20App/Document%20Scan.png",
        imageAlt: "Airline travel app travel document scanning screen",
      },
      {
        title: "Document Details",
        label: "03 / Passenger information",
        description: "A screen for reviewing or entering travel document details.",
        visual: "mobile-app",
        imageUrl:
          "/Projects%20Screenshots/UIUX%20Design/Airline%20Travel%20App/Document%20Manual%20Details.png",
        imageAlt: "Airline travel app travel document details screen",
      },
      {
        title: "Flight Timeline",
        label: "04 / Journey progress",
        description: "A timeline view of flight progress and travel milestones.",
        visual: "mobile-app",
        imageUrl:
          "/Projects%20Screenshots/UIUX%20Design/Airline%20Travel%20App/Flight%20Timeline.png",
        imageAlt: "Airline travel app flight timeline screen",
      },
      {
        title: "Flight Updates",
        label: "05 / Travel updates",
        description: "A screen for keeping passengers informed about their flight.",
        visual: "mobile-app",
        imageUrl:
          "/Projects%20Screenshots/UIUX%20Design/Airline%20Travel%20App/Flight%20Update.png",
        imageAlt: "Airline travel app flight update screen",
      },
      {
        title: "Luggage Tracking",
        label: "06 / Baggage journey",
        description: "A view of baggage status and luggage tracking information.",
        visual: "mobile-app",
        imageUrl:
          "/Projects%20Screenshots/UIUX%20Design/Airline%20Travel%20App/Luggage%20Tracking.png",
        imageAlt: "Airline travel app luggage tracking screen",
      },
      {
        title: "Boarding Pass",
        label: "07 / Boarding",
        description: "A digital boarding pass with flight and passenger details.",
        visual: "mobile-app",
        imageUrl:
          "/Projects%20Screenshots/UIUX%20Design/Airline%20Travel%20App/Boarding%20Pass.png",
        imageAlt: "Airline travel app digital boarding pass screen",
      },
    ],
    caseStudy: {
      process: [
        "Mapped key stages of the passenger journey.",
        "Organized the check-in and boarding pass flow.",
        "Explored luggage tracking and flight notification experiences.",
        "Designed the mobile interface in Figma.",
      ],
      solution:
        "A mobile airline app concept that brings check-in, boarding information, luggage tracking, and flight updates into one travel experience.",
      results: [
        "Defined a structured passenger journey.",
        "Explored the connection between check-in and boarding pass access.",
        "Designed concepts for luggage and flight status communication.",
      ],
      sections: [
        {
          title: "Passenger Journey",
          description:
            "The experience supports important steps before and during a flight.",
          points: [
            "Check-in availability",
            "Passenger registration and boarding pass",
            "Access to flight information",
          ],
        },
        {
          title: "Travel Updates",
          description:
            "The app explores ways to keep passengers informed about their journey.",
          points: [
            "Luggage tracking concept",
            "Flight update notifications",
            "Accessible travel information",
          ],
        },
      ],
    },
  },
  {
    title: "Smart Factory Sustainable Denim Website",
    slug: "smart-factory-website-design",
    category: "UI/UX Design",
    format: "Simple project",
    year: "2024",
    client: "Independent Concept",
    role: "UI/UX Designer",
    accent: "#a87500",
    visual: "website",
    imageUrl:
      "/Projects%20Screenshots/UIUX%20Design/Smart%20Factory/Home%20Page.png",
    imageAlt:
      "Smart Factory sustainable denim website homepage design",
    summary:
      "A sustainable denim storefront concept presenting the brand, its collection, and its product values.",
    overview:
      "A multi-page website design for a sustainable denim brand, covering its homepage, product collection, story, blog, and contact information.",
    challenge:
      "Present the clothing collection and sustainability message across a clear, consistent shopping experience.",
    direction:
      "Pair editorial fashion imagery with a restrained black, white, and gold palette and straightforward page navigation.",
    outcome:
      "A set of high-fidelity website screens for the brand's main pages and product collection.",
    services: ["UI/UX Design", "Website Design"],
    tools: ["Figma"],
    highlights: [
      "Sustainable denim storefront",
      "Product collection browsing",
      "Brand story and editorial content",
    ],
    goals: [
      "Present the brand and its sustainability message",
      "Make the denim collection easy to browse",
      "Provide clear paths to brand and contact information",
    ],
    metrics: [],
    gallery: [
      {
        title: "Homepage",
        label: "01 / Brand introduction",
        description:
          "Introduces the sustainable denim brand, its values, and featured products.",
        visual: "website",
        imageUrl:
          "/Projects%20Screenshots/UIUX%20Design/Smart%20Factory/Home%20Page.png",
        imageAlt: "Smart Factory homepage with sustainable denim messaging",
      },
      {
        title: "Product Collection",
        label: "02 / Shopping experience",
        description:
          "Displays the denim collection with product categories and item details.",
        visual: "website",
        imageUrl:
          "/Projects%20Screenshots/UIUX%20Design/Smart%20Factory/Products%20Page.png",
        imageAlt: "Smart Factory sustainable denim product collection page",
      },
      {
        title: "About the Brand",
        label: "03 / Brand story",
        description:
          "Presents the brand story and the people behind the sustainable fashion concept.",
        visual: "website",
        imageUrl:
          "/Projects%20Screenshots/UIUX%20Design/Smart%20Factory/About%20Page.png",
        imageAlt: "Smart Factory about page describing the brand story",
      },
      {
        title: "Blog",
        label: "04 / Editorial content",
        description:
          "Organizes editorial content around the brand and its collection.",
        visual: "website",
        imageUrl:
          "/Projects%20Screenshots/UIUX%20Design/Smart%20Factory/Blogs%20Page.png",
        imageAlt: "Smart Factory blog page design",
      },
      {
        title: "Contact",
        label: "05 / Contact information",
        description:
          "Provides visitors with a clear page for reaching the brand.",
        visual: "website",
        imageUrl:
          "/Projects%20Screenshots/UIUX%20Design/Smart%20Factory/Contact%20Page.png",
        imageAlt: "Smart Factory contact page design",
      },
    ],
    simpleProject: {
      scope:
        "A multi-page sustainable denim website concept focused on brand presentation and product discovery.",
      deliverables: [
        "Homepage design",
        "Product collection page",
        "About, blog, and contact pages",
      ],
      handoff: ["High-fidelity website screens designed in Figma"],
    },
  },
  {
    title: "Johnvents Apex League Campaign Graphics",
    slug: "johnvents-apex-league-graphics",
    category: "Graphic Design",
    format: "Simple project",
    year: "2025-2026",
    client: "Johnvents Apex League",
    role: "Graphic Designer",
    accent: "#c51f26",
    visual: "social-kit",
    imageUrl: "/Projects%20Screenshots/Graphic%20Design/Opening-Ceremony.png",
    imageAlt:
      "Apex League opening ceremony poster with team crests and event details",
    imageWidth: 1500,
    imageHeight: 1500,
    summary:
      "A set of campaign graphics for the Johnvents Apex League's 2025/26 season, covering key events and league programming.",
    overview:
      "Promotional artwork for the Apex League season, including an opening ceremony poster, a draw announcement, and a radio programme flyer.",
    challenge:
      "Communicate competition events and league programming through clear, distinct social graphics.",
    direction:
      "Use the league's red and black palette, football imagery, team marks, and concise event information across the campaign.",
    outcome:
      "A coordinated set of square graphics for the league's opening ceremony, season draw, and radio programme.",
    services: ["Graphic Design"],
    tools: [],
    highlights: [
      "Opening ceremony and match promotion",
      "2025/26 season draw announcement",
      "Crest 106.1 FM programme flyer",
    ],
    goals: [
      "Promote key league events",
      "Present match and programme details in social graphics",
    ],
    metrics: [],
    gallery: [
      {
        title: "Opening Ceremony",
        label: "01 / Event poster",
        description:
          "Promotes the opening ceremony and opening match of the competition.",
        visual: "social-kit",
        imageUrl: "/Projects%20Screenshots/Graphic%20Design/Opening-Ceremony.png",
        imageAlt:
          "Johnvents Apex League opening ceremony poster with team crests and match details",
        imageWidth: 1500,
        imageHeight: 1500,
      },
      {
        title: "League Draw",
        label: "02 / Season announcement",
        description:
          "Announces the 2025/26 Apex League draw with its event date and venue information.",
        visual: "social-kit",
        imageUrl: "/Projects%20Screenshots/Graphic%20Design/Apex-Draw.png",
        imageAlt: "Johnvents Apex League 2025/26 draw announcement poster",
        imageWidth: 1500,
        imageHeight: 1500,
      },
      {
        title: "Radio Programme",
        label: "03 / Programme promotion",
        description:
          "Promotes the league's Crest 106.1 FM programme and weekly broadcast time.",
        visual: "social-kit",
        imageUrl: "/Projects%20Screenshots/Graphic%20Design/Apex-Radio.png",
        imageAlt:
          "Johnvents Apex League Crest 106.1 FM radio programme promotional graphic",
        imageWidth: 1500,
        imageHeight: 1500,
      },
    ],
    simpleProject: {
      scope:
        "A season campaign for the Apex League, with graphics for competition events and radio programming.",
      deliverables: [
        "Opening ceremony poster",
        "League draw announcement",
        "Radio programme flyer",
      ],
      handoff: ["Three square PNG graphics"],
    },
  },
  {
    title: "Evelyn Cakes & Treats Campaign Graphics",
    slug: "evelyn-cakes-treats-graphics",
    category: "Graphic Design",
    format: "Simple project",
    year: "2024-2026",
    client: "Evelyn Cakes & Treats",
    role: "Graphic Designer",
    accent: "#a51d28",
    visual: "social-kit",
    imageUrl: "/Projects%20Screenshots/Graphic%20Design/Evelyn-cakes-and-pastries.png",
    imageAlt:
      "Evelyn Cakes & Treats promotional graphic featuring a celebration cake and bakery services",
    imageWidth: 1500,
    imageHeight: 1500,
    summary:
      "Promotional graphics for Evelyn Cakes & Treats, including a bakery overview, cake menu, and booking flyer.",
    overview:
      "A collection of branded graphics presenting the bakery's services, cake options, prices, and ordering information.",
    challenge:
      "Show the bakery's range and make menu and ordering details easy to find in promotional artwork.",
    direction:
      "Use a consistent red palette and cake photography across the overview graphic, menu, and booking flyer.",
    outcome:
      "A small campaign set covering bakery promotion, product pricing, and custom cake enquiries.",
    services: ["Graphic Design"],
    tools: [],
    highlights: [
      "Bakery services promotion",
      "Cake menu with prices",
      "Custom-order booking flyer",
    ],
    goals: [
      "Promote the bakery's products and services",
      "Make cake and ordering information easy to scan",
    ],
    metrics: [],
    gallery: [
      {
        title: "Bakery Promotion",
        label: "01 / Brand promotion",
        description:
          "Introduces the bakery's cake and pastry offering with contact details.",
        visual: "social-kit",
        imageUrl: "/Projects%20Screenshots/Graphic%20Design/Evelyn-cakes-and-pastries.png",
        imageAlt:
          "Evelyn Cakes & Treats promotional artwork featuring a celebration cake and service list",
        imageWidth: 1500,
        imageHeight: 1500,
      },
      {
        title: "Cake Menu",
        label: "02 / Menu design",
        description:
          "Lists cake varieties and prices in a branded menu layout.",
        visual: "social-kit",
        imageUrl: "/Projects%20Screenshots/Graphic%20Design/Evelyn%20Cakes%20Menu.png",
        imageAlt: "Evelyn Cakes & Treats menu listing cake options and prices",
        imageWidth: 3000,
        imageHeight: 3600,
      },
      {
        title: "Cake Booking Flyer",
        label: "03 / Order promotion",
        description:
          "Promotes cake orders with product photography and booking details.",
        visual: "social-kit",
        imageUrl:
          "/Projects%20Screenshots/Graphic%20Design/Evelyn-Cakes-new-main-flyer.png",
        imageAlt:
          "Evelyn Cakes & Treats booking flyer with cake photography and contact details",
        imageWidth: 1500,
        imageHeight: 1800,
      },
    ],
    simpleProject: {
      scope:
        "Promotional artwork for a bakery, spanning a service overview, a priced cake menu, and a booking flyer.",
      deliverables: [
        "Bakery promotion graphic",
        "Cake menu",
        "Cake booking flyer",
      ],
      handoff: ["Square and portrait PNG graphics"],
    },
  },
  {
    title: "HerExcellency Petals & Fans Flyer",
    slug: "herexcellency-petals-and-fans-flyer",
    category: "Graphic Design",
    format: "Simple project",
    year: "2026",
    client: "HerExcellency Petals & Fans",
    role: "Graphic Designer",
    accent: "#a124b4",
    visual: "social-kit",
    imageUrl:
      "/Projects%20Screenshots/Graphic%20Design/HerExcellency%20Petals%20%26%20Fans.png",
    imageAlt:
      "HerExcellency Petals & Fans flyer featuring a model, hand fans, and bridal services",
    imageWidth: 3000,
    imageHeight: 3300,
    summary:
      "A promotional flyer introducing HerExcellency Petals & Fans' bridal accessories and floral services.",
    overview:
      "The flyer presents hand fans, bridal bouquets, and fascinators in a portrait social graphic.",
    challenge:
      "Bring several related bridal products and services together in one promotional design.",
    direction:
      "Pair product photography with a purple and pink palette and clear service groupings.",
    outcome:
      "A portrait flyer that introduces the brand's products and services in one place.",
    services: ["Graphic Design"],
    tools: [],
    highlights: [
      "Bridal hand fans and bouquets",
      "Fascinator services",
      "Product-led portrait layout",
    ],
    goals: ["Introduce the brand's bridal products and services"],
    metrics: [],
    gallery: [
      {
        title: "Services Flyer",
        label: "01 / Promotional design",
        description:
          "Introduces the brand's hand fans, bridal bouquets, and fascinators.",
        visual: "social-kit",
        imageUrl:
          "/Projects%20Screenshots/Graphic%20Design/HerExcellency%20Petals%20%26%20Fans.png",
        imageAlt:
          "HerExcellency Petals & Fans promotional flyer with product and service details",
        imageWidth: 3000,
        imageHeight: 3300,
      },
    ],
    simpleProject: {
      scope:
        "A portrait promotional graphic for the brand's bridal accessories and floral services.",
      deliverables: ["Petals & Fans services flyer"],
      handoff: ["Portrait PNG graphic"],
    },
  },
  {
    title: "Dauntless Beads Promotional Design",
    slug: "dauntless-beads-promotional-design",
    category: "Graphic Design",
    format: "Simple project",
    year: "2026",
    client: "Dauntless Beads",
    role: "Graphic Designer",
    accent: "#a64720",
    visual: "social-kit",
    imageUrl: "/Projects%20Screenshots/Graphic%20Design/Dauntless%20Beads%20design.png",
    imageAlt:
      "Dauntless Beads promotional artwork featuring bead accessories and an order call to action",
    imageWidth: 3000,
    imageHeight: 3300,
    summary:
      "Promotional artwork showcasing Dauntless Beads accessories, custom beadwork, and ordering information.",
    overview:
      "The design presents beaded bags, jewellery, and custom bead services with product images and an order prompt.",
    challenge:
      "Show a broad range of bead products and custom services while keeping the order prompt visible.",
    direction:
      "Use product photography, a warm neutral palette, and grouped service details to structure the flyer.",
    outcome:
      "A portrait promotional design combining product examples, service information, and an order call to action.",
    services: ["Graphic Design"],
    tools: [],
    highlights: [
      "Beaded accessories and custom designs",
      "Product examples",
      "Order call to action",
    ],
    goals: ["Promote the beadwork range and custom order service"],
    metrics: [],
    gallery: [
      {
        title: "Bead Accessories Flyer",
        label: "01 / Product promotion",
        description:
          "Highlights bead accessories, custom designs, and ordering details.",
        visual: "social-kit",
        imageUrl: "/Projects%20Screenshots/Graphic%20Design/Dauntless%20Beads%20design.png",
        imageAlt:
          "Dauntless Beads flyer showing bead accessories, services, and an order prompt",
        imageWidth: 3000,
        imageHeight: 3300,
      },
    ],
    simpleProject: {
      scope:
        "A promotional flyer for Dauntless Beads' accessories and custom bead services.",
      deliverables: ["Bead accessories and services flyer"],
      handoff: ["Portrait PNG graphic"],
    },
  },
  {
    title: "ZaynThreads Promotional Flyer",
    slug: "zaynthreads-promotional-flyer",
    category: "Graphic Design",
    format: "Simple project",
    year: "2025",
    client: "ZaynThreads",
    role: "Graphic Designer",
    accent: "#d35691",
    visual: "social-kit",
    imageUrl: "/Projects%20Screenshots/Graphic%20Design/ZaynThreads-flyer.png",
    imageAlt:
      "ZaynThreads flyer showing tailoring services and examples of clothing",
    imageWidth: 1500,
    imageHeight: 1800,
    summary:
      "A promotional flyer introducing ZaynThreads' tailoring services and clothing range.",
    overview:
      "The flyer combines garment examples with a summary of the tailoring services offered by ZaynThreads.",
    challenge:
      "Present a varied clothing range and service list in a single portrait promotional design.",
    direction:
      "Use a pink palette, garment imagery, and a prominent tailoring message to organise the content.",
    outcome:
      "A portrait flyer that introduces the brand's clothing and tailoring services.",
    services: ["Graphic Design"],
    tools: [],
    highlights: [
      "Tailoring services promotion",
      "Garment imagery",
      "Portrait social graphic",
    ],
    goals: ["Introduce the brand's clothing and tailoring services"],
    metrics: [],
    gallery: [
      {
        title: "Tailoring Services Flyer",
        label: "01 / Brand promotion",
        description:
          "Showcases tailoring services alongside selected clothing examples.",
        visual: "social-kit",
        imageUrl: "/Projects%20Screenshots/Graphic%20Design/ZaynThreads-flyer.png",
        imageAlt:
          "ZaynThreads promotional flyer with garment examples and tailoring details",
        imageWidth: 1500,
        imageHeight: 1800,
      },
    ],
    simpleProject: {
      scope:
        "A portrait promotional flyer introducing ZaynThreads' clothing and tailoring services.",
      deliverables: ["Tailoring services flyer"],
      handoff: ["Portrait PNG graphic"],
    },
  },
];


export const projectCategories = Array.from(
  new Set(portfolioProjects.map((project) => project.category)),
);

export const projectServices = Array.from(
  new Set(portfolioProjects.flatMap((project) => project.services)),
).sort();

export function getProjectCategories(projects: PortfolioProject[]) {
  return Array.from(new Set(projects.map((project) => project.category)));
}

export function getProjectServices(projects: PortfolioProject[]) {
  return Array.from(
    new Set(projects.flatMap((project) => project.services)),
  ).sort();
}

export function getProjectBySlug(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug);
}

export function getRelatedProjects(project: PortfolioProject, count = 2) {
  return portfolioProjects
    .filter((item) => item.slug !== project.slug)
    .sort((first, second) => {
      const firstScore =
        Number(first.category === project.category) +
        first.services.filter((service) => project.services.includes(service))
          .length;
      const secondScore =
        Number(second.category === project.category) +
        second.services.filter((service) => project.services.includes(service))
          .length;

      return secondScore - firstScore;
    })
    .slice(0, count);
}
