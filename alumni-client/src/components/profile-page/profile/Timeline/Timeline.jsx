// One section of the profile: a heading, then entries on a thin line with dates on the left
export default function Timeline({ title, items }) {
  if (!items?.length) return null;
  return (
    <section aria-label={title}>
      <h3 className="text-lg font-semibold">{title}</h3>
      <ol className="mt-4">
        {items.map((item, i) => (
          <li key={i} className="relative grid grid-cols-[1rem_minmax(0,1fr)] gap-x-4 pb-6 last:pb-0 sm:grid-cols-[1rem_7.5rem_minmax(0,1fr)]">
            {/* dot and the line down to the next entry */}
            <span aria-hidden="true" className="relative flex justify-center">
              <span className="mt-1.5 size-2.5 rounded-full bg-primary ring-4 ring-primary/15" />
              {i < items.length - 1 && <span className="absolute top-5 bottom-[-0.25rem] w-px bg-border" />}
            </span>
            <p className="text-sm tabular-nums text-muted-foreground max-sm:col-start-2 sm:pt-0.5">{item.when}</p>
            <div className="min-w-0 max-sm:col-start-2">
              <p className="font-semibold">{item.title}</p>
              {item.subtitle && <p className="text-sm text-muted-foreground">{item.subtitle}</p>}
              {item.description && <p className="mt-1.5 text-sm leading-relaxed">{item.description}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
