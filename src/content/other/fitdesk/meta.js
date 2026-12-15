import Content from "./content.mdx";

export default {
  id: "fitdesk",

  title: "FitDesk",

  description:
    "A full-stack fitness studio management platform built to centralize client management, trainer scheduling, memberships, program enrollments, invoicing, and payments. Features a Next.js frontend integrated with Supabase PostgreSQL, authentication, Row-Level Security, database triggers, and relational data management.",

  tech: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Supabase",
    "PostgreSQL",
    "Supabase Auth",
    "Row-Level Security",
    "SQL",
    "Vercel",
  ],

  github: "https://github.com/princekrazy/FitDesk-demo",
  live: "https://fit-desk-demo.vercel.app/",
  demoCredentials: {
    email: "nano@fitdesk.com",
    password: "password",
  },

  featured: true,

  content: Content,
};
