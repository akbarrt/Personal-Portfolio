import { Link } from "react-router-dom";
import { PageMeta } from "@/components/PageMeta";
import { Terminal } from "@/components/Terminal";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

const HOME_PROJECT_COUNT = 2;
const recentProjects = projects.slice(0, HOME_PROJECT_COUNT);

function CvAction() {
  if (profile.cvUrl) {
    return (
      <ButtonLink href={profile.cvUrl} target="_blank" rel="noreferrer" variant="quiet">
        CV
      </ButtonLink>
    );
  }

  // TODO(akbar): add CV URL; the disabled button and "Coming soon" label are the placeholder.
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

      <section
        id="projects"
        aria-labelledby="projects-title"
        className="border-t border-line"
      >
        <div className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              id="projects-title"
              className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted"
            >
              Recent projects
            </h2>

            <Link
              to="/projects"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              More projects
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-5">
            {recentProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} headingLevel="h3" />
            ))}
          </div>

          <div className="mt-4 md:mt-5">
            <Terminal />
          </div>
        </div>
      </section>
    </>
  );
}
