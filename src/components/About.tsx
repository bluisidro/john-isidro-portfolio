import Image from "next/image";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { about, profile } from "@/data/portfolio";

function renderEmphasis(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-accent">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export function About() {
  return (
    <section id="about" className="scroll-mt-16 py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="About" title="A bit about me" index="01" />
          <div className="overflow-hidden text-base leading-relaxed text-neutral-600">
            <div className="relative mb-6 size-64 overflow-hidden rounded-[2rem] border border-neutral-200 sm:float-right sm:mb-4 sm:ml-8 sm:size-80">
              <Image
                src={profile.avatarUrl}
                alt={profile.name}
                width={384}
                height={384}
                className="size-full object-cover"
              />
            </div>
            {about.bio.map((paragraph, i) => (
              <p key={i} className="mb-4 last:mb-0">
                {renderEmphasis(paragraph)}
              </p>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
