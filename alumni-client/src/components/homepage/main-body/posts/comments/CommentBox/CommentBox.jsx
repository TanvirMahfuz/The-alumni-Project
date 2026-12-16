import { useState } from "react";
import { SendHorizontal } from "lucide-react";
import { usePostStore } from "../../../../../../store/usePostStore.js";
import { useUserStore } from "../../../../../../store/useUserStore.js";

function CommentBox({ localPost, setLocalPost }) {
  const authUser = useUserStore((s) => s.authUser);
  const [comment, setComment] = useState("");
  const [sending, setSending] = useState(false);
  const { commentOnPost } = usePostStore();

  if (!authUser) {
    return <p className="mt-3 px-1 text-sm text-muted-foreground">Log in to comment.</p>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim() || sending) return;
    setSending(true);
    const newPost = await commentOnPost(localPost._id, comment.trim());
    setSending(false);
    // Keep the typed comment if posting failed
    if (!newPost) return;
    setLocalPost((prev) => ({ ...prev, comments: newPost.comments }));
    setComment("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2.5">
      <img
        src={authUser.image || "/avatar.png"}
        alt=""
        onError={(e) => (e.currentTarget.src = "/avatar.png")}
        className="size-8 shrink-0 rounded-full object-cover"
      />
      <div className="relative min-w-0 flex-1">
        <label htmlFor={`comment-${localPost._id}`} className="sr-only">
          Write a comment
        </label>
        <input
          id={`comment-${localPost._id}`}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write a comment"
          autoComplete="off"
          className="h-10 w-full rounded-full border border-transparent bg-muted/60 pl-4 pr-11 text-sm placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <button
          type="submit"
          aria-label="Send comment"
          disabled={!comment.trim() || sending}
          className="absolute right-1 top-1/2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:text-muted-foreground disabled:hover:bg-transparent">
          <SendHorizontal className="size-4" />
        </button>
      </div>
    </form>
  );
}

export default CommentBox;
