// What a profile tab shows when there's nothing in it yet. On your own
// profile it points you to the place to add it.
export default function ProfileEmpty({ icon: Icon, title, message, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center">
      {Icon && (
        <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
          <Icon aria-hidden="true" className="size-6" />
        </span>
      )}
      <p className="mt-4 font-semibold">{title}</p>
      {message && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{message}</p>}
      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex h-9 cursor-pointer items-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          {actionLabel}
        </button>
      )}
    </div>
  );
}
