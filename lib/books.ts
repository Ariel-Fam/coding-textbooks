export type Category = "Frontend" | "Backend" | "Python" | "Tooling";

export interface Book {
  number: number;
  slug: string;
  title: string;
  description: string;
  pages: number;
  chapters: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: Category;
  accent: string;
  topics: string[];
  pdf: string;
  cover: string;
  sizeMb: string;
}

export const CATEGORIES: ("All" | Category)[] = [
  "All",
  "Frontend",
  "Backend",
  "Python",
  "Tooling",
];

export const BOOKS: Book[] = [
  {
    number: 1,
    slug: "nextjs",
    title: "The Complete Next.js Textbook",
    description:
      "Learn Next.js from the ground up — App Router, routing, data fetching, and deployment — and ship Taskflow, a full task-manager app, as the capstone.",
    pages: 67,
    chapters: 14,
    level: "Intermediate",
    category: "Frontend",
    accent: "#DC2626",
    topics: ["App Router", "Routing", "Data Fetching", "Deployment"],
    pdf: "/books/nextjs-textbook.pdf",
    cover: "/covers/nextjs.jpg",
    sizeMb: "0.9 MB",
  },
  {
    number: 2,
    slug: "python",
    title: "The Complete Python Textbook",
    description:
      "Python foundations through to a working FastAPI backend — the starting point of the whole series.",
    pages: 75,
    chapters: 15,
    level: "Beginner",
    category: "Python",
    accent: "#15803D",
    topics: ["Python Basics", "Functions", "OOP", "FastAPI"],
    pdf: "/books/python-textbook.pdf",
    cover: "/covers/python.jpg",
    sizeMb: "1.1 MB",
  },
  {
    number: 3,
    slug: "design-principles",
    title: "The Complete Design Principles Textbook",
    description:
      "Layout, typography, colour, and hierarchy — how to make interfaces that look good on purpose, not by accident.",
    pages: 60,
    chapters: 14,
    level: "Beginner",
    category: "Frontend",
    accent: "#EA580C",
    topics: ["Layout", "Typography", "Colour", "Hierarchy"],
    pdf: "/books/design-principles-textbook.pdf",
    cover: "/covers/design-principles.jpg",
    sizeMb: "0.9 MB",
  },
  {
    number: 4,
    slug: "gsap-nextjs",
    title: "The Complete GSAP + Next.js Textbook",
    description:
      "Scroll animations, page transitions, and timelines in Next.js — motion that feels deliberate, not decorative.",
    pages: 104,
    chapters: 14,
    level: "Intermediate",
    category: "Frontend",
    accent: "#0B8A3E",
    topics: ["GSAP", "Scroll Animations", "Page Transitions", "Timelines"],
    pdf: "/books/gsap-nextjs-textbook.pdf",
    cover: "/covers/gsap-nextjs.jpg",
    sizeMb: "1.1 MB",
  },
  {
    number: 5,
    slug: "3d-nextjs",
    title: "The Complete 3D + Next.js Textbook",
    description:
      "The best 3D workflow for Next.js, from Three.js basics to a polished Aria chair viewer capstone.",
    pages: 108,
    chapters: 14,
    level: "Advanced",
    category: "Frontend",
    accent: "#0E7490",
    topics: ["Three.js", "React Three Fiber", "3D Workflow"],
    pdf: "/books/3d-nextjs-textbook.pdf",
    cover: "/covers/3d-nextjs.jpg",
    sizeMb: "1.2 MB",
  },
  {
    number: 6,
    slug: "nextjs-recharts",
    title: "The Complete Next.js + Recharts Textbook",
    description:
      "Chart selection, Recharts fundamentals, and dashboards — ending with a full sales analytics dashboard capstone.",
    pages: 120,
    chapters: 14,
    level: "Intermediate",
    category: "Frontend",
    accent: "#BE185D",
    topics: ["Recharts", "Chart Selection", "Dashboards"],
    pdf: "/books/nextjs-recharts-textbook.pdf",
    cover: "/covers/nextjs-recharts.jpg",
    sizeMb: "1.3 MB",
  },
  {
    number: 7,
    slug: "nextjs-convex-clerk",
    title: "The Complete Next.js + Convex + Clerk Textbook",
    description:
      "Convex database, Clerk auth and billing, webhooks, and roles — build Taskflow Pro, a real multi-user app.",
    pages: 128,
    chapters: 16,
    level: "Advanced",
    category: "Backend",
    accent: "#B91C1C",
    topics: ["Convex", "Clerk Auth", "Billing", "Webhooks"],
    pdf: "/books/nextjs-convex-clerk-textbook.pdf",
    cover: "/covers/nextjs-convex-clerk.jpg",
    sizeMb: "1.3 MB",
  },
  {
    number: 8,
    slug: "nextjs-typescript",
    title: "The Complete Next.js + TypeScript Textbook",
    description:
      "Typed routes, data, and events, Zod validation, and migrating a JavaScript codebase to TypeScript.",
    pages: 138,
    chapters: 14,
    level: "Intermediate",
    category: "Frontend",
    accent: "#1E40AF",
    topics: ["Typed Routes", "Zod", "Migration"],
    pdf: "/books/nextjs-typescript-textbook.pdf",
    cover: "/covers/nextjs-typescript.jpg",
    sizeMb: "1.8 MB",
  },
  {
    number: 9,
    slug: "typescript",
    title: "The Complete TypeScript Textbook",
    description:
      "Strict mode, generics, utility and advanced types — plus a task-manager library and CLI capstone.",
    pages: 143,
    chapters: 14,
    level: "Intermediate",
    category: "Frontend",
    accent: "#B45309",
    topics: ["Strict Mode", "Generics", "Advanced Types"],
    pdf: "/books/typescript-textbook.pdf",
    cover: "/covers/typescript.jpg",
    sizeMb: "1.7 MB",
  },
  {
    number: 10,
    slug: "tailwind-css",
    title: "The Complete Tailwind CSS Textbook",
    description:
      "Tailwind v4, CSS-first — themes, responsive design, and a Fern & Field landing-page capstone.",
    pages: 122,
    chapters: 14,
    level: "Beginner",
    category: "Frontend",
    accent: "#047857",
    topics: ["Tailwind v4", "Themes", "Responsive Design"],
    pdf: "/books/tailwind-css-textbook.pdf",
    cover: "/covers/tailwind-css.jpg",
    sizeMb: "1.6 MB",
  },
  {
    number: 11,
    slug: "docker-python",
    title: "The Complete Docker + Python Textbook",
    description:
      "Docker 27 and Compose v2 — multi-stage builds, CI/CD, and production, containerizing a FastAPI + Postgres app.",
    pages: 82,
    chapters: 14,
    level: "Intermediate",
    category: "Tooling",
    accent: "#0D6EFD",
    topics: ["Docker 27", "Compose v2", "CI/CD", "Production"],
    pdf: "/books/docker-python-textbook.pdf",
    cover: "/covers/docker-python.jpg",
    sizeMb: "1.3 MB",
  },
  {
    number: 12,
    slug: "streamlit-python",
    title: "The Complete Streamlit + Python Textbook",
    description:
      "Turn Python scripts into interactive web apps — widgets, caching, multipage apps, and the SalesLens dashboard capstone.",
    pages: 74,
    chapters: 14,
    level: "Beginner",
    category: "Python",
    accent: "#DC2626",
    topics: ["Streamlit 1.x", "Widgets", "Caching", "Multipage Apps"],
    pdf: "/books/streamlit-python-textbook.pdf",
    cover: "/covers/streamlit-python.jpg",
    sizeMb: "1.3 MB",
  },
  {
    number: 13,
    slug: "flet-python",
    title: "The Complete Flet 0.28.3 + Python Textbook",
    description:
      "Flet 0.28.3 cross-platform apps for desktop, web, and mobile — TaskFlow rebuilt to run everywhere.",
    pages: 78,
    chapters: 14,
    level: "Intermediate",
    category: "Python",
    accent: "#4F46E5",
    topics: ["Flet 0.28.3", "Cross-Platform", "Desktop", "Mobile"],
    pdf: "/books/flet-python-textbook.pdf",
    cover: "/covers/flet-python.jpg",
    sizeMb: "1.4 MB",
  },
  {
    number: 14,
    slug: "vanilla-js-css-tailwind",
    title: "The Complete Vanilla JS, CSS and Tailwind Textbook",
    description:
      "ES2022, the CSS box model, Flexbox, Grid, and responsive design — then the same Roast & Root landing page built three ways.",
    pages: 137,
    chapters: 14,
    level: "Beginner",
    category: "Frontend",
    accent: "#CA8A04",
    topics: ["ES2022", "Flexbox", "Grid", "Tailwind v4"],
    pdf: "/books/vanilla-js-css-tailwind-textbook.pdf",
    cover: "/covers/vanilla-js-css-tailwind.jpg",
    sizeMb: "1.7 MB",
  },
  {
    number: 15,
    slug: "python-llm",
    title: "The Complete Python + LLMs & Agents Textbook",
    description:
      "Build Chatbots, RAG Systems & Agentic systems - This is a tutorial on how to use Ai programatically",
    pages: 93,
    chapters: 14,
    level: "Intermediate",
    category: "Python",
    accent: "#B45309",
    topics: ["Chatbot", "RAG Systems", "Agentic Systems", "Langchain"],
    pdf: "/books/python-llms-agents-textbook.pdf",
    cover: "/covers/python-llms-agents.jpg",
    sizeMb: "1.2 MB",
  },
  
];
