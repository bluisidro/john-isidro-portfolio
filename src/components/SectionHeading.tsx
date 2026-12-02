export function SectionHeading({
  eyebrow,
  title,
  index,
}: {
  eyebrow: string;
  title: string;
  index?: string;
}) {
  return (
    <div className="mb-10 flex items-end justify-between gap-4 border-b border-neutral-200 pb-6">
      <div>
        <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-neutral-500 uppercase">
          <span className="size-1.5 shrink-0 rounded-full bg-accent" />
          {eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
          {title}
        </h2>
      </div>
      {index && (
        <span className="hidden shrink-0 font-mono text-sm text-neutral-300 sm:block">
          {index}
        </span>
      )}
    </div>
  );
}
