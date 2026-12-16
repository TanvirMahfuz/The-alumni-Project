import React from "react";

function Tag({ Icon, label, selected, onClick, imageSrc, isActive, slidingHighlight = false }) {
  const isSelected = selected || isActive;
  // On the solid green sliding pill the text flips to the pill's foreground colour
  const selectedText = slidingHighlight ? "text-primary-foreground" : "text-primary";

  return (
    <div
      className={`group relative flex w-full justify-start items-center gap-2 px-4 py-3 rounded-2xl cursor-pointer transition-all duration-200
        ${
          // With slidingHighlight the parent draws the selected pill, so it can glide between tabs
          isSelected
            ? slidingHighlight ? "" : "bg-primary/20"
            : "hover:bg-primary/10"
        }
      `}
      onClick={onClick}>
      {imageSrc && (
        <img
          src={imageSrc}
          alt={label}
          className="w-10 h-10 rounded-full object-cover"
        />
      )}
      {Icon && <span className={`icon text-lg transition-colors ${
          isSelected ? selectedText : "text-gray-600 dark:text-white group-hover:text-primary/70 dark:group-hover:text-primary/70"
        }`}>{Icon}</span>}
      <p
        className={`truncate text-base font-medium transition-colors ${
          isSelected ? selectedText : "text-gray-600 dark:text-white group-hover:text-primary/70 dark:group-hover:text-primary/70"
        }`}>
        {label}
      </p>
    </div>
  );
}

export default Tag;
