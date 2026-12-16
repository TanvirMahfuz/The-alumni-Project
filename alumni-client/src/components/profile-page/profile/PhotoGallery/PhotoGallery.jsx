import { Images } from "lucide-react";
import ProfileEmpty from "../ProfileEmpty/ProfileEmpty.jsx";

export default function PhotoGallery({ photos = [], isOwn, name }) {
  if (!photos?.length) {
    return (
      <ProfileEmpty
        icon={Images}
        title="No photos yet"
        message={isOwn ? "Photos you add to your profile show up here." : `${name || "They"} hasn't added any photos.`}
      />
    );
  }
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {photos.map((src, index) => (
        <li key={index} className="overflow-hidden rounded-xl">
          <img src={src} alt={`Photo ${index + 1}`} className="aspect-square w-full object-cover" />
        </li>
      ))}
    </ul>
  );
}
