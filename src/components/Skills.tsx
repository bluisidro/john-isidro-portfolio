import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { skills } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 bg-neutral-50 py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Skills" title="Tools I work with" index="02" />
          <div className="grid gap-8 sm:grid-cols-2">
            {skills.map((group, i) => (
              <Reveal
                key={group.category}
                direction={i % 2 === 0 ? "left" : "right"}
                delayMs={(i % 2) * 80}
              >
                <h3 className="text-sm font-semibold text-neutral-900">
                  {group.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-sm text-neutral-600 transition-colors duration-200 hover:border-accent/40 hover:bg-accent/5 hover:text-accent"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
