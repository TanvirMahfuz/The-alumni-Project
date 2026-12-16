import { useEffect } from "react";
import { Loader2, Newspaper } from "lucide-react";
import Post from "../../../homepage/main-body/posts/post/Posts.jsx";
import { useProfileStore } from "../../../../store/useProfileStore";
import ProfileEmpty from "../ProfileEmpty/ProfileEmpty.jsx";

function UserPosts({ user, isOwn }) {
  const { getUserPosts, isLoading, posts } = useProfileStore();
  const id = user?._id;

  useEffect(() => {
    if (id) getUserPosts(id);
  }, [getUserPosts, id]);

  if (isLoading) {
    return (
      <p className="glass flex items-center justify-center gap-2 rounded-3xl py-14 text-sm text-muted-foreground">
        <Loader2 aria-hidden="true" className="size-4 animate-spin" /> Loading posts…
      </p>
    );
  }

  if (!posts?.length) {
    return (
      <div className="glass rounded-3xl">
        <ProfileEmpty
          icon={Newspaper}
          title="No posts yet"
          message={isOwn ? "What you share on the feed shows up here." : `${user?.name?.split(" ")[0] || "They"} hasn't posted yet.`}
        />
      </div>
    );
  }

  // Newest first
  const sorted = [...posts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return (
    <div className="space-y-4">
      {sorted.map((post) => (
        <Post key={post._id} post={post} />
      ))}
    </div>
  );
}

export default UserPosts;
