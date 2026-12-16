import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import PostBody from "./PostBody/PostBody";
import PostFooter from "./PostFooter/PostFooter";
import PostHeader from "./PostHeader/PostHeader";
import { useUserStore } from "../../../../../store/useUserStore.js";
import { usePostStore } from "../../../../../store/usePostStore.js";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";

const ghostButton =
  "inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const primaryButton =
  "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-[background-color,opacity] hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40";

function Posts({ post }) {
  const authUser = useUserStore((s) => s.authUser);
  const { editPost, deletePost } = usePostStore();
  const isMine = Boolean(authUser?._id) && authUser._id === (post.author?._id ?? post.author);

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(post.description ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const editRef = useRef(null);

  // Put the cursor at the end of the text when editing starts, and grow with it
  useEffect(() => {
    const el = editRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [editing, draft]);
  useEffect(() => {
    if (!editing) return;
    const el = editRef.current;
    el?.focus();
    el?.setSelectionRange(el.value.length, el.value.length);
  }, [editing]);

  const startEdit = () => {
    setDraft(post.description ?? "");
    setError("");
    setEditing(true);
  };

  const save = async () => {
    const text = draft.trim();
    if (!text && !post.images?.length) {
      setError("A post needs some text.");
      return;
    }
    if (text === (post.description ?? "").trim()) {
      setEditing(false);
      return;
    }
    setSaving(true);
    const res = await editPost(post._id, text);
    setSaving(false);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    setEditing(false);
    toast.success("Post updated");
  };

  const remove = async () => {
    setDeleting(true);
    const res = await deletePost(post._id);
    setDeleting(false);
    if (!res.ok) {
      toast.error(res.message);
      return;
    }
    setConfirmOpen(false);
    toast.success("Post deleted");
  };

  const edited =
    post.updatedAt && post.createdAt && new Date(post.updatedAt) - new Date(post.createdAt) > 60_000;

  return (
    <article className="glass rounded-2xl p-4 sm:p-5">
      <PostHeader
        author={post.author}
        createdAt={post.createdAt}
        edited={edited}
        isMine={isMine}
        onEdit={startEdit}
        onDelete={() => setConfirmOpen(true)}
      />

      {editing ? (
        <div className="mt-3">
          <label htmlFor={`edit-${post._id}`} className="sr-only">
            Edit your post
          </label>
          <textarea
            id={`edit-${post._id}`}
            ref={editRef}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              if (error) setError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setEditing(false);
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) save();
            }}
            rows={2}
            className="block w-full resize-none rounded-xl border border-border bg-background/60 px-3.5 py-2.5 text-[15px] leading-relaxed focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {error && (
            <p role="alert" className="mt-2 text-sm text-destructive">
              {error}
            </p>
          )}
          <div className="mt-2 flex justify-end gap-2">
            <button type="button" onClick={() => setEditing(false)} className={ghostButton}>
              Cancel
            </button>
            <button type="button" onClick={save} disabled={saving} className={primaryButton}>
              {saving && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        </div>
      ) : (
        <PostBody description={post.description} images={post.images} />
      )}

      <PostFooter post={post} author={post.author} />

      <Dialog open={confirmOpen} onOpenChange={(open) => !deleting && setConfirmOpen(open)}>
        <DialogContent className="sm:max-w-sm">
          <DialogTitle>Delete this post?</DialogTitle>
          <DialogDescription>
            It will be removed from the feed and your profile, along with its likes and comments. This can't be undone.
          </DialogDescription>
          <DialogFooter className="gap-2">
            <button type="button" onClick={() => setConfirmOpen(false)} className={ghostButton}>
              Cancel
            </button>
            <button
              type="button"
              onClick={remove}
              disabled={deleting}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-destructive px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50">
              {deleting && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
              {deleting ? "Deleting…" : "Delete"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </article>
  );
}

export default Posts;
