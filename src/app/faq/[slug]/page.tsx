import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { skillFaqs, getSkillFaqBySlug } from "@/data/skillFaq";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const dynamicParams = false;

export function generateStaticParams() {
  return skillFaqs.map((skill) => ({ slug: skill.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const skill = getSkillFaqBySlug(slug);

  return {
    title: skill ? `${skill.name} — FAQ` : "Skill FAQ",
    robots: { index: false, follow: false },
  };
}

export default async function SkillFaqPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const skill = getSkillFaqBySlug(slug);

  if (!skill) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-20 sm:py-28">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "FAQ", href: "/faq" },
          { label: skill.category, href: `/faq#${skill.category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` },
          { label: skill.name },
        ]}
      />
      <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-neutral-500 uppercase">
        <span className="size-1.5 rounded-full bg-accent" />
        {skill.category}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
        {skill.name}
      </h1>

      <div className="mt-8 space-y-8 text-base leading-relaxed text-neutral-600">
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-neutral-900 uppercase">
            What it is
          </h2>
          <p className="mt-2">{skill.summary}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-neutral-900 uppercase">
            How I've used it
          </h2>
          <p className="mt-2">{skill.experience}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-neutral-900 uppercase">
            Common interview questions
          </h2>
          <div className="mt-4 space-y-6">
            {skill.interviewQuestions.map((qa, i) => (
              <div
                key={i}
                className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5"
              >
                <p className="font-semibold text-neutral-900">{qa.question}</p>
                <p className="mt-2 text-sm">{qa.answer}</p>
                {qa.code && (
                  <pre className="mt-3 overflow-x-auto rounded-xl bg-neutral-900 p-4 text-xs leading-relaxed text-neutral-100">
                    <code>{qa.code}</code>
                  </pre>
                )}
                <div className="mt-3 border-t border-neutral-200 pt-3">
                  <p className="text-xs font-semibold tracking-wide text-accent uppercase">
                    My answer
                  </p>
                  <p className="mt-1 text-sm italic">
                    {qa.personalAnswer ?? "— add your own answer here —"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Link
        href="/"
        className="mt-12 inline-block text-sm text-neutral-500 transition-colors duration-200 hover:text-accent"
      >
        ← Back home
      </Link>
    </main>
  );
}
