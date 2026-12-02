import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Akbarrt",
  handle: "Akbar Noviandi",
  headline: "Greetings! I'm Akbar Noviandi, Informatics student.",
  location: "Kediri / Malang, Indonesia",
  siteUrl: "https://akbarrt.my.id",
  links: {
    github: "https://github.com/akbarrt",
    linkedin: "https://www.linkedin.com/in/akbarnoviandi/",
  },
  cvUrl: null,
  languages: [
    { name: "Indonesian", level: "native" },
    { name: "English", level: "intermediate" },
  ],
  bio: [
    "An Informatics College at University of Muhammadiyah Malang.",
    "I like writing code more than talking about it. Most of what I've built so far is coursework or small tools, and I send some of them to friends to see if they actually use them. The goal is to eventually ship something that solves a real problem for real people. I'd like to work as a software engineer.",
  ],
};
