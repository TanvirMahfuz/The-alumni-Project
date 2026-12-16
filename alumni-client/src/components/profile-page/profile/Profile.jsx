import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Loader2, UserX } from "lucide-react";
import { useUserStore } from "../../../store/useUserStore.js";
import { useProfileStore } from "../../../store/useProfileStore.js";

import PhotoGallery from "./PhotoGallery/PhotoGallery";
import ProfileBrief from "./profilebrief/ProfileBrief.jsx";
import TimelineSection from "./TimelineSection/TimelineSection.jsx";
import UpdateProfile from "../updateProfile/UpdateProfile.jsx";
import UserPosts from "./UserPosts/UserPosts.jsx";
import PDFViewer from "./PDFViewer/PDFViewer.jsx";
import ProfileEmpty from "./ProfileEmpty/ProfileEmpty.jsx";

const TABS = [
  { id: "profile", label: "About" },
  { id: "posts", label: "Posts" },
  { id: "photos", label: "Photos" },
  { id: "resume", label: "Resume" },
];

export default function Profile({ uid }) {
  const [activeTab, setActiveTab] = useState("profile");
  const authUser = useUserStore((s) => s.authUser);
  const { profile, getProfile } = useProfileStore();
  const [loading, setLoading] = useState(false);
  const tabRefs = useRef({});
  // The tabs only appear once the profile has loaded, so measure again then
  const loaded = Boolean(authUser?._id === uid ? authUser : profile?._id === uid ? profile : null);
  const [pill, setPill] = useState(null);

  // Put the highlight under the selected tab; the CSS transition slides it there,
  // the same way the Home sidebar's highlight moves
  useLayoutEffect(() => {
    const place = () => {
      const el = tabRefs.current[activeTab];
      setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [activeTab, uid, loaded]);

  const isOwn = Boolean(authUser?._id) && authUser._id === uid;
  const user = isOwn ? authUser : profile?._id === uid ? profile : null;

  useEffect(() => {
    setActiveTab("profile");
    if (!isOwn && uid && uid !== "undefined") {
      setLoading(true);
      getProfile(uid).finally(() => setLoading(false));
    }
  }, [isOwn, uid, getProfile]);

  if (!uid || uid === "undefined") {
    return (
      <div className="mx-auto max-w-md px-5 py-16">
        <div className="glass rounded-3xl">
          <ProfileEmpty
            icon={UserX}
            title="You're not logged in"
            message="Log in to see and edit your profile."
          />
          <div className="-mt-8 pb-10 text-center">
            <Link to="/login" className="text-sm font-semibold text-primary hover:underline underline-offset-2">
              Log in
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-5 py-16">
        <div className="glass rounded-3xl">
          {loading ? (
            <p className="flex items-center justify-center gap-2 py-14 text-sm text-muted-foreground">
              <Loader2 aria-hidden="true" className="size-4 animate-spin" /> Loading profile…
            </p>
          ) : (
            <ProfileEmpty icon={UserX} title="Profile not found" message="This person may have deleted their account." />
          )}
        </div>
      </div>
    );
  }

  const first = user.name?.split(" ")[0];
  const edit = () => setActiveTab("edit");
  // Fills the height left under the tab bar; the gap above it matches the gap below.
  // The area itself is invisible: only what's inside it shows.
  const scrollArea =
    "lg:-mx-2 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:overscroll-contain lg:px-2 lg:pb-2 [scrollbar-width:thin]";
  const editing = activeTab === "edit" && isOwn;

  return (
    // On wide screens the page doesn't scroll. The card and the tab bar stay put;
    // only the card's overflow and the tab content scroll.
    <div className="grid gap-6 px-4 py-6 sm:px-6 lg:h-full lg:grid-rows-1 lg:grid-cols-[26rem_minmax(0,1fr)] lg:gap-6 lg:px-8 lg:py-0 2xl:grid-cols-[28rem_minmax(0,1fr)]">
      <aside className="lg:h-full lg:overflow-y-auto lg:overscroll-contain lg:pb-4 lg:pt-6 lg:pr-1 [scrollbar-width:thin]">
        <ProfileBrief user={user} isOwn={isOwn} onEdit={edit} />
      </aside>

      <div className="flex min-w-0 flex-col lg:h-full lg:pb-4 lg:pt-6">
        {editing ? (
          // The card keeps the full height; only the form inside it scrolls
          <div className="glass flex flex-col rounded-3xl lg:min-h-0 lg:flex-1">
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-border/70 px-5 py-4 sm:px-7">
              <h2 className="text-xl font-bold">Edit profile</h2>
              <button
                type="button"
                onClick={() => setActiveTab("profile")}
                className="inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                Cancel
              </button>
            </div>
            <div className="px-1 sm:px-3 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:overscroll-contain [scrollbar-width:thin]">
              <UpdateProfile />
            </div>
          </div>
        ) : (
          <>
            <div
              role="tablist"
              aria-label="Profile sections"
              className="glass-popover relative flex shrink-0 gap-1 overflow-x-auto rounded-full p-1.5 [scrollbar-width:none]">
              {pill && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-1.5 rounded-full bg-primary transition-[left,width] duration-300 ease-out motion-reduce:transition-none"
                  style={{ left: pill.left, width: pill.width }}
                />
              )}
              {TABS.map((tab) => {
                const on = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => (tabRefs.current[tab.id] = el)}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative h-9 shrink-0 cursor-pointer rounded-full px-4 text-sm font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      on ? "text-primary-foreground" : "text-muted-foreground hover:text-primary"
                    }`}>
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div role="tabpanel" className={`mt-4 ${scrollArea}`}>
              {activeTab === "posts" ? (
                <UserPosts user={user} isOwn={isOwn} />
              ) : (
                <div className="glass rounded-3xl p-5 sm:p-7">
                  {activeTab === "profile" && <TimelineSection user={user} isOwn={isOwn} onEdit={edit} />}
                  {activeTab === "photos" && <PhotoGallery photos={user.photos} isOwn={isOwn} name={first} />}
                  {activeTab === "resume" && (
                    <PDFViewer pdfUrl={user.resume?.length > 0 ? user.resume : null} isOwn={isOwn} name={first} onEdit={edit} />
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
