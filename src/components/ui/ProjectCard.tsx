import type { Project } from "@/types";
import { TagList } from "@/components/ui/Tag";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className="grid gap-4 border-b border-line py-10 sm:grid-cols-12 sm:gap-6">
      <p className="font-mono text-xs text-muted sm:col-span-2">
        {String(index + 1).padStart(2, "0")}
      </p>

      <div className="sm:col-span-10">
        {project.image ? (
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            className="mb-6 w-full border border-line"
          />
        ) : null}

        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 className="text-xl font-medium tracking-tight">{project.title}</h2>
          <div className="flex gap-4 font-mono text-xs">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="text-accent underline decoration-line underline-offset-4 hover:decoration-accent"
              >
                demo
              </a>
            ) : null}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-accent underline decoration-line underline-offset-4 hover:decoration-accent"
            >
              repo
            </a>
          </div>
        </div>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        {project.role ? (
          <p className="mt-4 font-mono text-xs text-muted">Role: {project.role}</p>
        ) : null}

        {project.problem ? (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            {project.problem}
          </p>
        ) : null}

        {project.highlights && project.highlights.length > 0 ? (
          <ul className="mt-4 space-y-2">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="pl-4 -indent-4 text-sm text-muted">
                - {highlight}
              </li>
            ))}
          </ul>
        ) : null}

        <TagList tags={project.tags} className="mt-5" />
      </div>
    </article>
  );
}
