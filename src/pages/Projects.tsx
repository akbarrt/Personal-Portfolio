import { PageMeta } from "@/components/PageMeta";
import { Terminal } from "@/components/Terminal";
import { PageIntro } from "@/components/ui/PageIntro";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <>
      <PageMeta
        title="Projects"
        description="Projects by Akbar Noviandi: SIMORG, SiLupa, and a Library Management System."
        path="/projects"
      />

      <PageIntro title="Projects" description="Coursework and small tools." />

      <div className="mx-auto w-full max-w-3xl px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-4 md:mt-5">
          <Terminal />
        </div>
      </div>
    </>
  );
}
