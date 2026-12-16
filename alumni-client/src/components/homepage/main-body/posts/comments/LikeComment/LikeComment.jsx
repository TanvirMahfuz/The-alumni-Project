import React from "react";
import { MessageCircle, ThumbsUp } from "lucide-react";
import { useUserStore } from "../../../../../../store/useUserStore.js";
import { usePostStore } from "../../../../../../store/usePostStore.js";

function LikeComment({
  localPost,
  setLocalPost,
  commentsOpen,
  setCommentsOpen,
}) {
  const { authUser } = useUserStore();
  const { likePost, removeLikePost } = usePostStore();
  const [liked, setLiked] = React.useState(
    localPost.likes.includes(authUser?._id)
  );

  const handleClick = () => {
    setCommentsOpen(!commentsOpen);
  };

  const handleLike = () => {
    if (!authUser) return;

    const alreadyLiked = localPost.likes.includes(authUser._id);

    if (alreadyLiked) {
      const newLikes = localPost.likes.filter((id) => id !== authUser._id);
      setLocalPost((prevPost) => ({ ...prevPost, likes: newLikes }));
      setLiked(false);
      removeLikePost({ id: localPost._id, userId: authUser._id });
    } else {
      setLocalPost((prevPost) => ({
        ...prevPost,
        likes: [...prevPost.likes, authUser._id],
      }));
      setLiked(true);
      likePost({ id: localPost._id, userId: authUser._id });
    }
  };

  React.useEffect(() => {
    setLiked(localPost.likes.includes(authUser?._id));
  }, [localPost.likes, authUser?._id]);

  const likes = localPost?.likes?.length ?? 0;
  const comments = localPost?.comments?.length ?? 0;
  const action =
    "inline-flex h-9 cursor-pointer items-center gap-2 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="mt-3 flex items-center gap-1 border-t border-border/60 pt-2 -mx-1.5">
      <button
        type="button"
        onClick={handleLike}
        disabled={!authUser}
        aria-pressed={liked}
        title={authUser ? undefined : "Log in to like posts"}
        className={`${action} ${liked ? "text-primary" : ""}`}>
        <ThumbsUp aria-hidden="true" className={`size-[18px] ${liked ? "fill-primary/20" : ""}`} />
        {likes} {likes === 1 ? "like" : "likes"}
      </button>
      <button type="button" onClick={handleClick} aria-expanded={commentsOpen} className={action}>
        <MessageCircle aria-hidden="true" className="size-[18px]" />
        {comments} {comments === 1 ? "comment" : "comments"}
      </button>
    </div>
  );
}

export default LikeComment;
