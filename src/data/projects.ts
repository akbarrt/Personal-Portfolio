import type { Project } from "@/types";

// TODO(akbar): add image, demoUrl, role, problem, and highlights when they exist.
// The card hides any field that is not set.
export const projects: Project[] = [
  {
    slug: "simorg",
    title: "SIMORG",
    description:
      "Inventory management for organizations. CRUD, dashboard statistics, data persisted to CSV. Desktop GUI built with Java Swing.",
    tags: ["Java", "Swing", "OOP", "CSV"],
    repoUrl: "https://github.com/akbarrt/simorg-java-inventory",
  },
  {
    slug: "silupa",
    title: "SiLupa",
    description:
      "Dashboard for tracking harvests, stock, storage capacity, and distribution flow, with live analytics.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    repoUrl: "https://github.com/akbarrt/SiLupa-Frontend",
  },
  {
    slug: "library-management-system",
    title: "Library Management System",
    description:
      "Team project covering book cataloging, borrowing and returns, and availability tracking.",
    tags: ["Java", "OOP", "Team project"],
    repoUrl: "https://github.com/akbarrt/LibrarySystem",
  },
];
