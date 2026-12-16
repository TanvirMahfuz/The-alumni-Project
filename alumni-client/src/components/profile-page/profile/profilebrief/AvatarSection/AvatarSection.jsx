import React from "react";
import { cameraIcon } from "../../../../../assets/icons";
import { useUserStore } from "../../../../../store/useUserStore";
import { imagesToBase64 } from "../../../../../bin/Image2base64";
import { FILE_UPLOADS_ENABLED, UPLOADS_DISABLED_MESSAGE } from "../../../../../config/uploads";
import { toast } from "sonner";

function AvatarSection() {
  const { authUser, updateUser } = useUserStore();
  const [formData, setFormData] = React.useState({});
  const [loading, setLoading] = React.useState(false); // ⬅️ Loading state
  const fileInputRef = React.useRef(null);

  React.useEffect(() => {
    setFormData(authUser);
  }, [authUser]);

  const handleEditClick = () => {
    if (!FILE_UPLOADS_ENABLED) {
      toast.info(UPLOADS_DISABLED_MESSAGE);
      return;
    }
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !FILE_UPLOADS_ENABLED) return;

    try {
      setLoading(true); // ⬅️ Start loading
      const base64 = await imagesToBase64([file]);
      const updatedUser = { ...authUser, image: base64 };
      setFormData(updatedUser);
      await updateUser(updatedUser); // assume updateUser returns a promise
    } catch (error) {
      console.error("Error converting image:", error);
    } finally {
      setLoading(false); // ⬅️ End loading
    }
  };

  return (
    <div className="relative size-28">
      {/* Avatar image */}
      <img
        src={formData?.image?.length > 0 ? formData.image : "/avatar.png"}
        alt=""
        className={`size-full cursor-pointer rounded-full object-cover ring-4 ring-background shadow-md transition duration-300 hover:opacity-85 ${
          loading ? "opacity-50" : ""
        }`}
        onClick={handleEditClick}
      />

      {/* Loading overlay */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center rounded-full bg-background/60">
          <div className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
        </div>
      )}

      {/* Camera icon overlay */}
      <button
        type="button"
        aria-label="Change profile photo"
        onClick={handleEditClick}
        className="absolute -bottom-0.5 -right-0.5 z-10 grid size-9 cursor-pointer place-items-center rounded-full bg-background text-primary shadow ring-1 ring-border transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-5">
        {cameraIcon}
      </button>

      {/* Hidden file input */}
      {FILE_UPLOADS_ENABLED && (
        <input
          type="file"
          accept="image/*"
          className="hidden"
          ref={fileInputRef}
          onChange={handleFileChange}
        />
      )}
    </div>
  );
}

export default AvatarSection;
