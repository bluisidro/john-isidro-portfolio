import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { projects } from "@/data/portfolio";
import { ArrowUpRightIcon, GitHubIcon } from "./icons";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 bg-neutral-50 py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Highlights"
            title="Key engineering achievements"
            index="04"
          />
          <div className="space-y-6">
            {projects.map((project, i) => (
              <Reveal
                key={project.title}
                direction={i % 2 === 0 ? "left" : "right"}
                delayMs={(i % 3) * 80}
              >
                <div className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg">
                  <span
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100"
                  />
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold text-neutral-900">
                      {project.title}
                    </h3>
                    <div className="flex shrink-0 items-center gap-3 text-neutral-500">
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} repository`}
                          className="transition-all duration-200 hover:-translate-y-0.5 hover:text-neutral-900"
                        >
                          <GitHubIcon className="size-[18px]" />
                        </a>
                      )}
                      {project.href && (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live site`}
                          className="transition-all duration-200 hover:-translate-y-0.5 hover:text-neutral-900"
                        >
                          <ArrowUpRightIcon className="size-[18px]" />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-neutral-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
