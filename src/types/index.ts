export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  repoUrl: string;
  image?: ProjectImage;
  demoUrl?: string;
  role?: string;
  problem?: string;
  highlights?: string[];
};

export type Course = {
  title: string;
};

export type Language = {
  name: string;
  level: string;
};

export type Profile = {
  name: string;
  handle: string;
  headline: string;
  location: string;
  siteUrl: string;
  links: {
    github: string;
    linkedin: string;
    instagram: string;
  };
  cvUrl: string | null;
  languages: Language[];
  bio: string[];
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  created_at: string;
};

export type MessageInput = {
  name: string;
  email: string;
  message: string;
};
