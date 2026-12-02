import { ContactForm } from "@/components/ContactForm";
import { PageMeta } from "@/components/PageMeta";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";
import { courses } from "@/data/courses";
import { profile } from "@/data/profile";

export function About() {
  return (
    <>
      <PageMeta
        title="About"
        description="Akbar Noviandi is an informatics student at University of Muhammadiyah Malang."
        path="/about"
      />

      <PageIntro title="About" />

      <Section id="profile" title="Profile">
        <div className="max-w-2xl space-y-5 text-base leading-relaxed">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="languages" title="Languages">
        <ul className="max-w-xl">
          {profile.languages.map((language) => (
            <li
              key={language.name}
              className="flex items-baseline justify-between gap-4 border-b border-line py-2"
            >
              <span className="text-sm">{language.name}</span>
              <span className="font-mono text-xs text-muted capitalize">
                {language.level}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      {courses.length > 0 ? (
        <Section id="courses" title="Courses">
          <ul className="max-w-xl">
            {courses.map((course) => (
              <li key={course.title} className="border-b border-line py-2 text-sm">
                {course.title}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section id="contact" title="Contact" className="scroll-mt-24 sm:scroll-mt-32">
        <ContactForm />
      </Section>
    </>
  );
}
