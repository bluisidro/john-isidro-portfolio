import type { Metadata } from "next";
import Link from "next/link";
import { skillFaqs } from "@/data/skillFaq";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Skill FAQ Index",
  robots: { index: false, follow: false },
};

function categorySlug(category: string) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export default function SkillFaqIndexPage() {
  const categories = Array.from(new Set(skillFaqs.map((skill) => skill.category)));

  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-20 sm:py-28">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
      <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-neutral-500 uppercase">
        <span className="size-1.5 rounded-full bg-accent" />
        Skill FAQ Index
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
        All skill pages
      </h1>

      <div className="mt-10 space-y-8">
        {categories.map((category) => (
          <div key={category} id={categorySlug(category)} className="scroll-mt-16">
            <h2 className="text-sm font-semibold tracking-wide text-neutral-900 uppercase">
              {category}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {skillFaqs
                .filter((skill) => skill.category === category)
                .map((skill) => (
                  <li key={skill.slug}>
                    <Link
                      href={`/faq/${skill.slug}`}
                      className="inline-block rounded-full border border-neutral-200 bg-white px-3 py-1 text-sm text-neutral-600 transition-colors duration-200 hover:border-accent/40 hover:bg-accent/5 hover:text-accent"
                    >
                      {skill.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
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
