import React from "react";
import CreatePost from "../main-body/posts/create-post/CreatePost.jsx";
import Posts from "../main-body/posts/post/Posts.jsx";
import SidebarLeft from "../main-body/sidebar-left/SidebarLeft.jsx";
import { usePostStore } from "../../../store/usePostStore.js";
import EmptyState from "../../common/EmptyState/EmptyState.jsx";
import { FaRegNewspaper } from "react-icons/fa";
function Mainbody() {
  const { allPosts, getAllPosts } = usePostStore();
  const [loaded, setLoaded] = React.useState(false);
  React.useEffect(() => {
    getAllPosts().finally(() => setLoaded(true));
  }, []);
  return (
    <div className="h-full grid grid-cols-1 lg:grid-cols-8 xl:grid-cols-9 pt-4">
      <div className="relative h-full w-full col-span-1 md:col-span-8 xl:col-span-6 px-4 pb-24 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <CreatePost />
        {loaded && !allPosts?.length && (
          <EmptyState
            icon={FaRegNewspaper}
            title="No Posts Yet"
            message="Nothing has been shared yet. Be the first to start a conversation by creating a post above."
          />
        )}
        {allPosts?.length > 0 && (
          <div className="mt-4 space-y-4">
            {allPosts.map((post) => (
              <Posts key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>

      <div className="hidden lg:col-span-3 xl:block h-full overflow-y-auto">
        <SidebarLeft />
      </div>
    </div>
  );
}

export default Mainbody;
