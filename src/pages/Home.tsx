import { Link } from "react-router-dom";
import { PageMeta } from "@/components/PageMeta";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/Tag";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

function CvAction() {
  if (profile.cvUrl) {
    return (
      <ButtonLink href={profile.cvUrl} target="_blank" rel="noreferrer" variant="quiet">
        CV
      </ButtonLink>
    );
  }

  return (
    <span className="inline-flex items-center gap-3">
      <Button variant="quiet" disabled aria-describedby="cv-note">
        CV
      </Button>
      <span id="cv-note" className="font-mono text-xs text-muted">
        Coming soon
      </span>
    </span>
  );
}

export function Home() {
  return (
    <>
      <PageMeta title={profile.name} description={profile.headline} />

      <header className="mx-auto w-full max-w-3xl px-5 pt-16 pb-14 sm:px-8 sm:pt-24">
        <p className="font-mono text-xs text-muted">
          {profile.handle} / {profile.location}
        </p>

        <h1 className="mt-8 max-w-2xl text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
          {profile.headline}
        </h1>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <ButtonLink
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            variant="quiet"
          >
            GitHub
          </ButtonLink>
          <ButtonLink
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            variant="quiet"
          >
            LinkedIn
          </ButtonLink>
          <CvAction />
        </div>
      </header>

      <Section id="projects" title="Projects">
        <ul>
          {projects.map((project) => (
            <li
              key={project.slug}
              className="border-b border-line py-6 first:pt-0 last:border-b-0 last:pb-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <h3 className="text-base font-medium">{project.title}</h3>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-accent underline decoration-line underline-offset-4 hover:decoration-accent"
                >
                  repo
                </a>
              </div>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                {project.description}
              </p>

              <TagList tags={project.tags} className="mt-3" />
            </li>
          ))}
        </ul>

        <p className="mt-8">
          <Link
            to="/projects"
            className="text-sm underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            All projects
          </Link>
        </p>
      </Section>
    </>
  );
}
