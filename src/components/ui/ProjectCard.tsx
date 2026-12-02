import type { Project } from "@/types";

type ProjectCardProps = {
  project: Project;
  headingLevel?: "h2" | "h3";
};

export function ProjectCard({ project, headingLevel = "h2" }: ProjectCardProps) {
  const Heading = headingLevel;
  const href = project.demoUrl ?? project.repoUrl;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-2xl border border-line bg-surface p-5 transition-[translate,border-color] duration-200 hover:-translate-y-0.5 hover:border-ink/40 active:translate-y-0 active:border-ink/60 focus-visible:outline-offset-4 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6"
    >
      <div className="aspect-video overflow-hidden rounded-lg border border-line bg-surface">
        {project.image ? (
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full items-center justify-center px-4 text-center font-mono text-sm text-muted"
          >
            {project.title}
          </div>
        )}
      </div>

      <Heading className="mt-5 text-xl font-semibold tracking-tight">
        {project.title}
      </Heading>

      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
        {project.description}
      </p>
    </a>
  );
}
