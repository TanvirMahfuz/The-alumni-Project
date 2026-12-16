import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useDropzone } from "react-dropzone";
import { ImagePlus, Loader2, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import fallbackAvatar from "../../../../../assets/avatar.png";
import { useUserStore } from "../../../../../store/useUserStore.js";
import { usePostStore } from "../../../../../store/usePostStore.js";
import { imagesToBase64 } from "../../../../../bin/Image2base64.js";
import { FILE_UPLOADS_ENABLED } from "../../../../../config/uploads.js";

const MAX_PHOTOS = 5;

const actionClass =
  "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

// The box at the top of the feed. Clicking it opens the composer in a dialog.
// Closing the dialog without posting keeps what you wrote.
function CreatePost() {
  const authUser = useUserStore((s) => s.authUser);
  const { createPost, isCreatingPost } = usePostStore();
  const [open, setOpen] = useState(false);

  const [text, setText] = useState("");
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState("");
  const textRef = useRef(null);

  // Grow with the text, up to a limit
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 360)}px`;
  }, [text, open]);

  // Let go of preview URLs when photos are removed or the box unmounts
  useEffect(() => () => photos.forEach((p) => URL.revokeObjectURL(p.preview)), [photos]);

  const { getInputProps, open: pickPhotos } = useDropzone({
    accept: { "image/*": [".jpeg", ".jpg", ".png", ".gif", ".webp"] },
    noClick: true,
    noKeyboard: true,
    disabled: !FILE_UPLOADS_ENABLED,
    onDrop: (accepted) => {
      const room = MAX_PHOTOS - photos.length;
      if (accepted.length > room) setError(`You can add up to ${MAX_PHOTOS} photos.`);
      const added = accepted.slice(0, room).map((file) => ({ file, preview: URL.createObjectURL(file) }));
      setPhotos((prev) => [...prev, ...added]);
    },
  });

  if (!authUser) {
    return (
      <section aria-label="Share a post" className="glass flex flex-wrap items-center gap-4 rounded-2xl p-5">
        <p className="min-w-0 flex-1 text-sm text-muted-foreground">
          Log in to share news, ask a question or post an update for ICT alumni.
        </p>
        <Link
          to="/login"
          className="inline-flex h-9 items-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          Log in
        </Link>
      </section>
    );
  }

  const firstName = authUser.name?.split(" ")[0];
  const canPost = (text.trim() || photos.length > 0) && !isCreatingPost;

  const submit = async (e) => {
    e?.preventDefault();
    if (!canPost) return;
    setError("");
    let images = [];
    try {
      images = await imagesToBase64(photos.map((p) => p.file));
    } catch {
      setError("One of those photos couldn't be read. Remove it and try again.");
      return;
    }
    const res = await createPost({ description: text.trim(), images });
    if (!res?.ok) {
      setError(res?.message || "Your post wasn't shared. Try again.");
      return;
    }
    setText("");
    setPhotos([]);
    setOpen(false);
    toast.success("Post shared");
  };

  const avatarImg = (size) => (
    <img
      src={authUser.image || fallbackAvatar}
      alt=""
      onError={(e) => (e.currentTarget.src = fallbackAvatar)}
      className={`${size} shrink-0 rounded-full object-cover`}
    />
  );
  const prompt = `What's new, ${firstName || "there"}?`;

  return (
    <>
      <section aria-label="Share a post" className="glass flex items-center gap-3 rounded-2xl p-3 sm:p-4">
        {avatarImg("size-11")}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="h-11 min-w-0 flex-1 cursor-pointer truncate rounded-full bg-muted/60 px-5 text-left text-base text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {text.trim() ? <span className="text-foreground">{text.trim()}</span> : prompt}
        </button>
        {FILE_UPLOADS_ENABLED && (
          <button
            type="button"
            aria-label="Add a photo"
            onClick={() => setOpen(true)}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <ImagePlus className="size-5" />
          </button>
        )}
      </section>

      <Dialog open={open} onOpenChange={(next) => !isCreatingPost && setOpen(next)}>
        <DialogContent
          className="gap-0 p-0 sm:max-w-xl"
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            const el = textRef.current;
            el?.focus();
            el?.setSelectionRange(el.value.length, el.value.length);
          }}>
          <div className="border-b border-border/70 px-5 py-4">
            <DialogTitle className="text-lg font-semibold">Create post</DialogTitle>
            <DialogDescription className="sr-only">Share an update with ICT alumni</DialogDescription>
          </div>

          <form onSubmit={submit} className="flex max-h-[80dvh] flex-col">
            <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-4">
              <div className="flex items-center gap-3">
                {avatarImg("size-10")}
                <p className="font-semibold">{authUser.name}</p>
              </div>
              <label htmlFor="new-post" className="sr-only">
                Write a post
              </label>
              <textarea
                id="new-post"
                ref={textRef}
                rows={4}
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  if (error) setError("");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit(e);
                }}
                placeholder={prompt}
                className="mt-3 block min-h-28 w-full resize-none bg-transparent text-lg leading-relaxed placeholder:text-muted-foreground focus:outline-none"
              />

              {photos.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {photos.map((p, i) => (
                    <li key={p.preview} className="relative">
                      <img src={p.preview} alt={p.file.name} className="size-24 rounded-xl object-cover" />
                      <button
                        type="button"
                        aria-label={`Remove ${p.file.name}`}
                        onClick={() => setPhotos((prev) => prev.filter((_, j) => j !== i))}
                        className="absolute -right-1.5 -top-1.5 grid size-6 cursor-pointer place-items-center rounded-full bg-foreground text-background shadow transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        <X className="size-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {error && (
                <p role="alert" className="mt-3 text-sm text-destructive">
                  {error}
                </p>
              )}
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-border/70 px-5 py-3">
              {FILE_UPLOADS_ENABLED && (
                <>
                  <input {...getInputProps()} />
                  <button
                    type="button"
                    onClick={pickPhotos}
                    disabled={photos.length >= MAX_PHOTOS}
                    className={actionClass}>
                    <ImagePlus aria-hidden="true" className="size-4" />
                    Photo
                  </button>
                </>
              )}
              <span className="hidden text-xs text-muted-foreground sm:inline">Ctrl or ⌘ + Enter to post</span>
              <button
                type="submit"
                disabled={!canPost}
                className="ml-auto inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-[background-color,opacity,scale] duration-200 hover:bg-primary/90 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100">
                {isCreatingPost && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
                {isCreatingPost ? "Posting…" : "Post"}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default CreatePost;
