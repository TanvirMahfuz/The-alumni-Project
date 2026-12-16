import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { usePostStore } from "../../../../../../store/usePostStore.js";

function AllComment({ comments }) {
  const [complete, setComplete] = useState(null);
  const { getCompleteComments } = usePostStore();

  useEffect(() => {
    let live = true;
    getCompleteComments(comments).then((list) => live && setComplete(list));
    return () => {
      live = false;
    };
  }, [comments, getCompleteComments]);

  if (!comments?.length) {
    return <p className="mt-3 px-1 text-sm text-muted-foreground">No comments yet.</p>;
  }
  if (!complete) {
    return <p className="mt-3 px-1 text-sm text-muted-foreground">Loading comments…</p>;
  }

  return (
    <ul className="mt-3 max-h-80 space-y-3 overflow-y-auto pr-1">
      {complete.map((comment) => (
        <li key={comment._id} className="flex items-start gap-2.5">
          <img
            src={comment?.author?.image || "/avatar.png"}
            alt=""
            onError={(e) => (e.currentTarget.src = "/avatar.png")}
            className="size-8 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0 rounded-2xl bg-muted/60 px-3.5 py-2">
            {comment?.author?._id ? (
              <Link to={`/profile/${comment.author._id}`} className="text-sm font-semibold hover:underline underline-offset-2">
                {comment.author.name}
              </Link>
            ) : (
              <span className="text-sm font-semibold text-muted-foreground">Deleted user</span>
            )}
            <p className="whitespace-pre-line break-words text-sm">{comment?.content}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default AllComment;
