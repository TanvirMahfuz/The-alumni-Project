import { Plus } from "lucide-react";

// The top of a list page (Events, Hiring): a large title with a sentence about
// what's here, and the page's one main action on the right
function PageHeader({ title, summary, actionLabel, onAction }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 pt-8 pb-6 md:pt-12 md:pb-8">
      <div className="min-w-0 max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 min-h-6 text-base text-muted-foreground" aria-live="polite">
          {summary}
        </p>
      </div>
      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-[background-color,scale] duration-200 hover:bg-primary/90 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          <Plus aria-hidden="true" className="size-4" />
          {actionLabel}
        </button>
      )}
    </header>
  );
}

export default PageHeader;
