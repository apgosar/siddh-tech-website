/**
 * Roles. The careers list, each job page, its structured data, the sitemap
 * and the application form all read from here: add a role to ROLES and it
 * appears everywhere. Set `filled` to keep the job description up while
 * refusing applications; remove the role to take it down altogether.
 *
 * Safe to import from client components (no server-only code here).
 */
export interface Role {
  slug: string;
  title: string;
  /** The position is taken: shown, but closed to applications. */
  filled?: boolean;
  /** ISO date the role was posted. */
  posted: string;
  employmentType: "INTERN" | "FULL_TIME" | "PART_TIME" | "CONTRACTOR";
  location: { display: string; locality: string; region: string; country: string };
  workMode: string;
  pay: { display: string; min: number; max: number; unit: "MONTH" | "YEAR" };
  duration: string;
  summary: string;
  about: { intro: string; products: { name: string; text: string }[]; closing: string };
  work: { intro: string; items: string[] };
  lookingFor: { intro: string; must: string[]; nice: string[] };
  benefits: string[];
  logistics: [string, string][];
  process: string[];
  closing: string;
}

export const ROLES: Role[] = [
  {
    slug: "full-stack-developer-intern",
    title: "Full Stack Developer Intern",
    posted: "2026-12-11",
    filled: true,
    employmentType: "INTERN",
    location: { display: "Dahisar, Mumbai", locality: "Dahisar, Mumbai", region: "Maharashtra", country: "IN" },
    workMode: "Hybrid, at least 3 days a week in the office",
    pay: { display: "₹8,000 to ₹10,000 per month", min: 8000, max: 10000, unit: "MONTH" },
    duration: "6 months, with scope for a full-time offer",
    summary:
      "A Full Stack Developer Intern at SiddhTech.ai builds features that live paying customers use every day, works on real problem statements, ships code to production and learns how a small product team runs end to end.",
    about: {
      intro:
        "SiddhTech.ai builds AI-native software for operations-heavy industries in India, starting with real estate construction and clinics. Our products are small enough that your work is visible from day one, and real enough that customers notice when it ships.",
      products: [
        {
          name: "Neev CMS",
          text: "a construction management system for real estate developers. It sends payment demands to buyers on WhatsApp and handles reminders, receipts and message logs.",
        },
        {
          name: "SwasthyaConnect",
          text: "scheduling, records and patient communication for clinics, now live with its first clinic partners.",
        },
      ],
      closing:
        "The team brings together engineers and people from the real estate and construction side, so you will hear directly from the people who use what you build.",
    },
    work: {
      intro:
        "You will own small features end to end, from understanding the customer problem to shipping and watching it in production.",
      items: [
        "Build and improve web screens that developers, site teams and clinic staff use daily",
        "Write backend APIs, database queries and background jobs behind those screens",
        "Work on integrations such as WhatsApp messaging, payment reminders and receipts",
        "Help add AI features that save customers time, such as drafting messages or reading documents",
        "Fix bugs reported by live customers and learn to debug real production issues",
        "Write tests, review code with the team and keep documentation current",
        "Join customer calls or site visits now and then to see how the product is used",
      ],
    },
    lookingFor: {
      intro:
        "We care more about what you have built than where you studied. Students in their final year, recent graduates and self-taught developers are all welcome to apply.",
      must: [
        "Working knowledge of JavaScript, HTML and CSS",
        "Experience building user interfaces with React",
        "Experience building backend services or APIs in Python or Node.js",
        "Comfort with MySQL and at least one NoSQL database, such as MongoDB",
        "Comfort with Git and GitHub",
        "At least one project you can show us: a GitHub repo, a live link or a demo",
        "Clear written and spoken communication, and the habit of asking questions early",
      ],
      nice: [
        "TypeScript, Next.js or Vite",
        "An ORM such as Prisma, or experience with PostgreSQL",
        "Mobile apps with React Native and Expo",
        "Testing with Vitest or a similar tool",
        "Experience with an AI or LLM API in a project of your own",
        "Familiarity with Docker, Google Cloud Run or CI/CD",
        "Experience with messaging integrations such as WhatsApp",
        "Interest in real estate, construction or healthcare operations",
        "Ability to explain technical things to non-technical users, in English and a local language",
      ],
    },
    benefits: [
      "Code in production used by paying customers, not a practice project",
      "Work directly with the founder and get mentoring from him, an engineer with 12+ years at Intel in design automation",
      "Code reviews on every change, so you learn how production software is written",
      "Exposure to the whole product: design, backend, deployment, support and customer feedback",
      "A monthly stipend of ₹8,000 to ₹10,000, based on skills and experience",
      "An internship certificate and a letter of recommendation for strong work",
      "A chance of a full-time offer at the end of the 6 months, based on your work",
    ],
    logistics: [
      ["Location", "Dahisar, Mumbai"],
      ["Work mode", "Hybrid, at least 3 days a week in the office"],
      ["Working hours", "10am to 6pm, Saturdays working"],
      ["Duration", "6 months, with scope for a full-time offer"],
      ["Start date", "January 2027"],
      ["Stipend", "₹8,000 to ₹10,000 per month"],
      ["Tech stack", "Python, Node.js, React, MySQL, NoSQL"],
      ["Laptop", "Bring your own laptop"],
    ],
    process: [
      "Short call to get to know you (20 minutes)",
      "A small take-home task or live coding session based on real work",
      "Final conversation with the founder",
    ],
    closing:
      "We welcome applicants of every background, gender and ability. If you need any adjustment during the process, tell us and we will make it work.",
  },
];

export function findRole(slug: string): Role | undefined {
  return ROLES.find((role) => role.slug === slug);
}

export const FILLED_MESSAGE = "This position is filled. Come back later to this page to check for more positions.";

export const MAX_RESUME_MB = 5;
export const MAX_RESUME_BYTES = MAX_RESUME_MB * 1024 * 1024;
export const RESUME_ACCEPT = ".pdf,.doc,.docx";
