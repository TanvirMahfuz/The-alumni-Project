import { Link } from "react-router-dom";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import { formatSmartDateTime } from "../../../../../../bin/DateTime.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Who wrote it and when. The author also gets a menu to edit or delete it.
function PostHeader({ author, createdAt, edited, isMine, onEdit, onDelete }) {
  return (
    <div className="flex items-center gap-3">
      <img
        src={author?.image?.length > 0 ? author.image : "/avatar.png"}
        alt=""
        onError={(e) => (e.currentTarget.src = "/avatar.png")}
        className="size-11 shrink-0 rounded-full object-cover"
      />
      <div className="min-w-0 flex-1">
        {author?._id ? (
          <Link
            to={`/profile/${author._id}`}
            className="block truncate font-semibold hover:underline underline-offset-2 focus-visible:outline-none focus-visible:underline">
            {author.name}
          </Link>
        ) : (
          <span className="font-semibold text-muted-foreground">Deleted user</span>
        )}
        {createdAt && (
          <p className="text-xs text-muted-foreground">
            {formatSmartDateTime(createdAt)}
            {edited && " · Edited"}
          </p>
        )}
      </div>

      {isMine && (
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger
            aria-label="Post options"
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-muted">
            <MoreVertical className="size-5" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="glass-popover w-40">
            <DropdownMenuItem onSelect={onEdit} className="cursor-pointer gap-2">
              <Pencil className="size-4" /> Edit post
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={onDelete} variant="destructive" className="cursor-pointer gap-2">
              <Trash2 className="size-4" /> Delete post
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}

export default PostHeader;
