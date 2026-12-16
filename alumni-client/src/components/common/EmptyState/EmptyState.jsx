import React from "react";

// Page wrapper shared with the Events page: same background, padding and scrolling.
export const PAGE_SHELL =
  "relative h-full flex flex-col px-6 pb-24 overflow-y-auto";

// Empty-list placeholder. The default (page) size mirrors the Events "No Events Yet" screen
// exactly; `compact` is for sidebars and small panels.
function EmptyState({
  icon: Icon,
  title,
  message,
  compact = false,
  className = "",
}) {
  if (compact) {
    return (
      <div
        className={`flex flex-col justify-center items-center text-center py-10 px-4 text-gray-600 dark:text-gray-200 ${className}`}>
        {Icon && <Icon aria-hidden="true" className="w-10 h-10 mb-3 text-primary opacity-80" />}
        <h2 className="text-base font-semibold mb-2">{title}</h2>
        {message && <p className="text-sm max-w-md text-gray-500 dark:text-gray-400">{message}</p>}
      </div>
    );
  }

  return (
    <div
      className={`flex-1 py-16 flex flex-col justify-center items-center text-center p-6 text-gray-600 dark:text-gray-200 ${className}`}>
      {Icon && <Icon aria-hidden="true" className="w-32 h-32 mb-4 text-primary opacity-80" />}
      <h2 className="text-2xl font-semibold mb-2">{title}</h2>
      {message && <p className="max-w-md">{message}</p>}
    </div>
  );
}

export default EmptyState;
