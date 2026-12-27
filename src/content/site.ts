/**
 * Single content source for pwok.me.
 *
 * Add a new intent view (for example `/dxlondon27`) by appending an entry to
 * `views`. Known paths are prerendered at build time. Unknown paths serve the
 * hub with a friendly 404.
 *
 * Do not put a phone number or personal email in this file or anywhere else
 * on the site. Do not list talks that were submitted but not accepted.
 */

export const blockIds = [
  "hero",
  "about",
  "talks",
  "projects",
  "links",
  "talk",
  "resources",
  "connect",
] as const;

export type BlockId = (typeof blockIds)[number];

export type TalkStatus = "published" | "upcoming";

export type Talk = {
  id: string;
  title: string;
  titleIsPlaceholder?: boolean;
  event: string;
  dateLabel: string;
  duration?: string;
  location?: string;
  speakers?: string[];
  status: TalkStatus;
  summary: string;
  abstract?: string;
  notes?: string[];
  pagePath?: string;
  videoUrl?: string;
  sessionUrl?: string;
  embedUrl?: string;
  poster?: string;
  posterAlt?: string;
};

export type Project = {
  id: string;
  name: string;
  summary: string;
  href?: string;
  hrefLabel?: string;
  status?: string;
  children?: Project[];
};

export type LinkItem = {
  label: string;
  href: string;
  detail?: string;
};

export type Placeholder = {
  label: string;
  detail: string;
};

export type View = {
  /** URL path, with a leading slash. Use `/` for the hub. */
  path: string;
  /** Document title, without the site suffix. */
  title: string;
  description: string;
  /** Blocks to render, in order. */
  blocks: BlockId[];
  kicker?: string;
  headline?: string;
  intro?: string;
  /** Talk featured by the `talk` block. */
  talkId?: string;
  /** Subset of projects. Defaults to every project. */
  projectIds?: string[];
  placeholders?: Placeholder[];
  ogImage?: string;
};

export const person = {
  name: "Patrick Walker",
  handle: "pwok",
  location: "Near Lisburn and Belfast, Northern Ireland",
  role: "Tech lead and architect, Customer Security at eBay",
  siteName: "pwok.me",
  siteUrl: "https://pwok.me",
  linkedin: "https://uk.linkedin.com/in/patrick-walker",
  github: "https://github.com/PatrickWalker",
} as const;

export const about = {
  lead: "I am an engineering leader in agentic AI and customer security. I still like the work of building systems, and of helping other people do the same.",
  paragraphs: [
    "At eBay I am a tech lead and architect in Customer Security, the team focused on protecting customers from cybercrime and fraud. I have been with the team for about four years, first as a staff engineer and, since 2024, as architect. The recent work has been moving our data collection and processing onto the Cloudflare Developer Platform, and making those workflows more AI-native.",
    "I have been in software for about twenty years, across testing, support, development, release engineering, and leading teams. I have helped build engineering sites from the first hire, in Belfast and Dublin.",
    "I am a Cursor Ambassador. I co-ran Google Developers Group and Golang meetups in Belfast for two years, and ran Go sessions for the local Women Who Code chapter. I also coach youth football with Downshire Young Men, and I am applying for a UEFA C licence.",
  ],
  career: [
    {
      period: "2022 – now",
      org: "eBay",
      role: "Staff engineer, then tech lead and architect, Customer Security",
    },
    {
      period: "2022",
      org: "Insider",
      role: "Engineering manager",
    },
    {
      period: "2022",
      org: "iManage",
      role: "Senior engineering manager",
    },
    {
      period: "2020 – 2022",
      org: "Peak6 NI",
      role: "Senior staff engineer",
    },
    {
      period: "2019 – 2020",
      org: "Cynash",
      role: "Director of software engineering",
    },
    {
      period: "2018 – 2019",
      org: "Teamwork.com",
      role: "Senior software engineer",
    },
    {
      period: "2017 – 2018",
      org: "Reward Insight",
      role: "Site lead",
    },
    {
      period: "2010 – 2017",
      org: "NantHealth",
      role: "Engineer through to principal engineer and engineering manager",
    },
    {
      period: "2005 – 2010",
      org: "AMT-Sybex and Mobile Cohesion",
      role: "Programmer, then test automation engineer",
    },
  ],
} as const;

export const talks: Talk[] = [
  {
    id: "cloudflare-connect-2026",
    title: "Modern customer security engineering",
    event: "Cloudflare Connect 2026",
    dateLabel: "23 October 2026",
    duration: "20 min",
    location: "San Francisco",
    speakers: ["Patrick Walker", "Cristian Cortez"],
    status: "published",
    summary:
      "How we rebuilt a security-focused production data processing platform on the Cloudflare Developer Platform, with Cristian Cortez.",
    abstract:
      "How we rebuilt a security-focused production data processing platform on the Cloudflare Developer Platform. Designing an AI-native architecture, building and operating AI-driven processing pipelines in production, levelling up workflows with Cloudflare AI Gateway, coordinating distributed workflows and long-running processes, observability, reliability and operational lessons, what got simpler, what stayed hard, and what we'd do differently.",
    notes: [
      "Customer security at eBay is about protecting customers from cybercrime and fraud, rather than the usual focus on vulnerabilities and network intrusion. The team is about seven years old.",
      "In the talk we described protecting tens of millions of eBay customers, and banning over 6 million illicit accounts. Trust is the thing a marketplace has to keep.",
      "The landscape is moving quickly, and so are the people attacking it. We chose to rebuild rather than keep patching the previous systems, and to treat customer security as a platform engineering problem.",
      "Cristian walked through Project Starlord: migrating the collection pipeline, giving researchers a harness, and running more of the work with agents. Compared with the previous year, protective actions increased five times.",
      "What we would still say out loud: partners still matter, first-party collection now does more of the work, and if an agent is acting for a customer, we have to think about the security of that delegate too.",
    ],
    pagePath: "/talks/cloudflare-connect-2026",
    videoUrl: "https://cloudflare.tv/videos/modern-customer-security-engineering",
    sessionUrl:
      "https://www.cloudflare.com/connect/2026/session/modern-customer-security-engineering",
    embedUrl: "https://iframe.videodelivery.net/e5da4a8ecdd0d00afa96c00afc6c4c41",
    poster: "/talks/cloudflare-connect-2026.jpg",
    posterAlt:
      "Title card for Modern customer security engineering, with Patrick Walker and Cristian Cortez listed as speakers",
  },
  {
    id: "beltech-2027",
    title: "Skills engineers need when agents write the code",
    titleIsPlaceholder: true,
    event: "BelTech 2027",
    dateLabel: "Date to be confirmed",
    duration: "20 min",
    location: "Belfast",
    speakers: ["Patrick Walker"],
    status: "upcoming",
    summary:
      "A 20-minute talk on code ownership when agents write more of the code, with a live quiz-me demo. Final title and date are still to be confirmed. The programme is expected in January or February 2027.",
    pagePath: "/beltech27",
  },
];

export const projects: Project[] = [
  {
    id: "quiz-me",
    name: "quiz-me",
    summary:
      "An open-source skill for Claude Code and Cursor. It quizzes you on code your agents wrote, with lead-level questions about failure modes, blast radius, and design trade-offs. When you struggle, it nudges rather than handing over the answer. MIT licensed, and still early.",
    href: "https://github.com/PatrickWalker/quiz-me",
    hrefLabel: "View on GitHub",
    status: "Open source",
  },
  {
    id: "clubpillars",
    name: "ClubPillars",
    summary:
      "A sports club platform I am building for grassroots clubs across football, rugby, hockey and GAA. It is early, and the public site at clubpillars.com is still catching up. Two pieces of it are taking shape first.",
    status: "Early stage",
    children: [
      {
        id: "sessionpep",
        name: "Session Pep",
        summary:
          "A free session-planning app for grassroots coaches. Plan the session, run it from your phone at the pitch, and jot down how it went. I built it to plan my own team's sessions.",
        href: "https://sessionpep.com",
        hrefLabel: "sessionpep.com",
        status: "Available",
      },
      {
        id: "find-your-fund",
        name: "Find Your Fund",
        summary:
          "Helps clubs find funding and work through an application. Still early, and there is no public site for it yet.",
        status: "In progress",
      },
    ],
  },
  {
    id: "soccernet-2027",
    name: "SoccerNet 2027",
    summary:
      "I am entering the SoccerNet Game State Reconstruction challenge to learn sports computer vision, aimed at set-piece analysis from grassroots Veo footage.",
    status: "Learning in public",
  },
];

export const links: LinkItem[] = [
  {
    label: "LinkedIn",
    href: person.linkedin,
    detail: "The best place to connect",
  },
  {
    label: "GitHub",
    href: person.github,
    detail: "Code, including quiz-me",
  },
  {
    label: "Cloudflare Connect talk",
    href: "/talks/cloudflare-connect-2026",
    detail: "Modern customer security engineering",
  },
  {
    label: "Session Pep",
    href: "https://sessionpep.com",
    detail: "Session planning for grassroots coaches",
  },
];

export const views: View[] = [
  {
    path: "/",
    title: "Patrick Walker",
    description:
      "Patrick Walker is an engineering leader in agentic AI and customer security at eBay. He speaks, builds, and coaches grassroots football near Belfast.",
    kicker: "pwok.me",
    headline: "Patrick Walker",
    intro:
      "Engineering leader in agentic AI and customer security at eBay. I speak, I build, and I coach grassroots football near Belfast.",
    blocks: ["hero", "about", "talks", "projects", "links"],
    ogImage: "/og/hub.jpg",
  },
  {
    path: "/beltech27",
    title: "BelTech 2027",
    description:
      "Patrick Walker's upcoming BelTech 2027 talk on the skills engineers need when agents write the code, with a live quiz-me demo.",
    kicker: "BelTech 2027 · Belfast",
    headline: "Thanks for coming over",
    intro:
      "I am speaking at BelTech on the skills engineers still need when agents write more of the code. The date and final title are still to be confirmed.",
    blocks: ["hero", "talk", "resources", "connect", "about", "links"],
    talkId: "beltech-2027",
    placeholders: [
      {
        label: "Slides",
        detail: "Coming after the talk.",
      },
      {
        label: "Recording",
        detail: "Coming after the talk.",
      },
    ],
    ogImage: "/og/beltech27.jpg",
  },
  {
    path: "/pillars",
    title: "ClubPillars, Session Pep and Find Your Fund",
    description:
      "Early tools Patrick Walker is building for grassroots club committees and coaches: ClubPillars, Session Pep and Find Your Fund.",
    kicker: "For club committees and coaches",
    headline: "Tools for grassroots clubs",
    intro:
      "I coach youth football, and I am building a few modest tools for clubs and the people who run them. Session Pep is the one you can try today.",
    blocks: ["hero", "projects", "about", "connect", "links"],
    projectIds: ["clubpillars"],
    ogImage: "/og/pillars.jpg",
  },
  {
    path: "/talks",
    title: "Talks",
    description:
      "Talks by Patrick Walker, including Modern customer security engineering at Cloudflare Connect 2026 and an upcoming BelTech 2027 session.",
    kicker: "Speaking",
    headline: "Talks",
    intro: "A short list of talks I have given, and one that is still coming up.",
    blocks: ["hero", "talks", "connect", "links"],
    ogImage: "/og/talks.jpg",
  },
  {
    path: "/talks/cloudflare-connect-2026",
    title: "Modern customer security engineering",
    description:
      "Patrick Walker and Cristian Cortez at Cloudflare Connect 2026, on rebuilding eBay's customer security data platform on the Cloudflare Developer Platform.",
    kicker: "Cloudflare Connect 2026",
    headline: "Modern customer security engineering",
    intro:
      "A 20-minute session with Cristian Cortez on how we rebuilt a security-focused production data platform, and what we learned running it.",
    blocks: ["hero", "talk", "connect", "links"],
    talkId: "cloudflare-connect-2026",
    ogImage: "/og/cloudflare-connect-2026.jpg",
  },
];

export const hubView = views.find((view) => view.path === "/")!;

export function getView(path: string): View | undefined {
  const normalised = normalisePath(path);
  return views.find((view) => view.path === normalised);
}

export function getTalk(id: string): Talk | undefined {
  return talks.find((talk) => talk.id === id);
}

export function getProjects(ids?: string[]): Project[] {
  if (!ids || ids.length === 0) return projects;
  return ids
    .map((id) => projects.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project));
}

export function normalisePath(path: string): string {
  if (!path || path === "/") return "/";
  const withSlash = path.startsWith("/") ? path : `/${path}`;
  return withSlash.replace(/\/+$/, "") || "/";
}

export function pageTitle(view: View): string {
  if (view.path === "/") return `${person.name} · ${person.siteName}`;
  return `${view.title} · ${person.name}`;
}
