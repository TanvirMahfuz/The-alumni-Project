import React, { useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { imagesToBase64 } from "../../../../../bin/Image2base64";
import { FILE_UPLOADS_ENABLED } from "../../../../../config/uploads";

const LABEL = (
  <>
    Cover image <span className="ms-1.5 font-normal text-muted-foreground">optional</span>
  </>
);

// Drop or pick one image for the event; shows a preview with a remove button.
function ImageUpload({ image, setImage }) {
  const inputRef = useRef(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const preview = typeof image === "string" && image.startsWith("data:image") ? image : "";

  if (!FILE_UPLOADS_ENABLED) {
    return (
      <div className="grid gap-1.5">
        <p className="text-sm font-medium">{LABEL}</p>
        <p role="status" className="flex items-center gap-2 rounded-xl bg-muted/60 px-3 py-2.5 text-sm text-muted-foreground">
          <ImagePlus aria-hidden="true" className="size-4 shrink-0" />
          Image uploads aren't available yet. The event will show its date instead.
        </p>
      </div>
    );
  }

  const handleFile = async (file) => {
    if (!file.type.startsWith("image/")) return setError("That file isn't an image. Pick a PNG or JPG.");
    if (file.size > 10 * 1024 * 1024) return setError("That image is over 10 MB. Pick a smaller one.");
    try {
      const [base64] = await imagesToBase64([file]);
      setImage(base64);
      setError("");
    } catch {
      setError("That image couldn't be read. Try another one.");
    }
  };

  return (
    <div className="grid gap-1.5">
      <label htmlFor="event-image" className="text-sm font-medium">{LABEL}</label>
      {preview ? (
        <div className="relative overflow-hidden rounded-xl">
          <img src={preview} alt="Cover preview" className="h-36 w-full object-cover" />
          <button
            type="button"
            onClick={() => setImage(null)}
            aria-label="Remove image"
            className="glass-popover absolute end-2 top-2 grid size-8 cursor-pointer place-items-center rounded-full">
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const file = e.dataTransfer.files[0];
            if (file) handleFile(file);
          }}
          onClick={() => inputRef.current?.click()}
          className={`flex h-28 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed text-center transition-colors ${
            isDragging ? "border-primary bg-primary/10" : "border-input hover:border-primary/60 hover:bg-primary/5"
          }`}>
          <ImagePlus aria-hidden="true" className="size-5 text-muted-foreground" />
          <p className="text-sm">
            <span className="font-medium text-primary">Choose an image</span> or drop one here
          </p>
          <p className="text-xs text-muted-foreground">PNG or JPG, up to 10 MB</p>
        </div>
      )}
      <input ref={inputRef} id="event-image" type="file" accept="image/*" className="sr-only" onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])} />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

export default ImageUpload;
