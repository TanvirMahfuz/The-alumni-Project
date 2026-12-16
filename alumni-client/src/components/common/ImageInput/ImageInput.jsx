import React from "react";
import { photoIcon } from "../../../assets/icons.jsx";
import { FILE_UPLOADS_ENABLED } from "../../../config/uploads";

function ImageInput({
  name = "image",
  id = "image-upload",
  icon,
  onChange,
  multiple = false,
  onUnavailable,
}) {
  if (!FILE_UPLOADS_ENABLED) {
    // No file picker: tell the parent so it can show the "not available" notice
    return (
      <button
        type="button"
        onClick={onUnavailable}
        aria-label="Attach image (not available yet)"
        className="photo-btn grid size-10 shrink-0 place-items-center rounded-full text-muted-foreground/50 cursor-not-allowed">
        {icon || photoIcon}
      </button>
    );
  }

  return (
    <div className="photo-btn grid size-10 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary">
      <label htmlFor={id} className="cursor-pointer" title="Attach images">
        {icon || photoIcon}
      </label>
      <input
        type="file"
        id={id}
        name={name}
        className="hidden"
        multiple={multiple}
        onChange={onChange}
      />
    </div>
  );
}

export default ImageInput;
