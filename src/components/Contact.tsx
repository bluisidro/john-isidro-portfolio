import { Container } from "./Container";
import { profile } from "@/data/portfolio";
import { primaryButton } from "./buttonStyles";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 py-20 sm:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 px-8 py-14 text-center">
            <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-accent" />
            <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-neutral-500 uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              Contact
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
              Let&apos;s work together
            </h2>
            <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-neutral-600">
              I&apos;m currently open to new opportunities. Feel free to
              reach out if you&apos;d like to collaborate or just say hi.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className={`mt-8 inline-block ${primaryButton} px-6 py-3`}
            >
              {profile.email}
            </a>
            <p className="mt-4 text-sm text-neutral-500">
              {profile.phone} · {profile.location}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
