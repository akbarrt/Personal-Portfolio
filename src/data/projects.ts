import type { Project } from "@/types";

export const projects: Project[] = [
  // TODO(akbar): add screenshot
  {
    slug: "simorg",
    title: "SIMORG",
    description:
      "Inventory management for organizations. CRUD, dashboard statistics, data persisted to CSV. Desktop GUI built with Java Swing.",
    tags: ["Java", "Swing", "OOP", "CSV"],
    repoUrl: "https://github.com/akbarrt/simorg-java-inventory",
        image: {
      src: "https://opengraph.githubassets.com/1/akbarrt/simorg-java-inventory",
      alt: "SiLupa harvest dashboard",
      width: 1200,
      height: 640,
    },
  },
  // TODO(akbar): add screenshot
  {
    slug: "silupa",
    title: "SiLupa",
    description:
      "Dashboard for tracking harvests, stock, storage capacity, and distribution flow, with live analytics.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    repoUrl: "https://github.com/akbarrt/SiLupa-Frontend",
    image: {
      src: "https://opengraph.githubassets.com/1/akbarrt/SiLupa-Frontend",
      alt: "SiLupa harvest dashboard",
      width: 1200,
      height: 640,
    },
  },
  // TODO(akbar): add screenshot
  // {
  //   slug: "library-management-system",
  //   title: "Library Management System",
  //   description:
  //     "Team project covering book cataloging, borrowing and returns, and availability tracking.",
  //   tags: ["Java", "OOP", "Team project"],
  //   repoUrl: "https://github.com/akbarrt/LibrarySystem",
  // },
];
