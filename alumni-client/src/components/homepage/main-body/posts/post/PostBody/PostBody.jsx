import ImageGallery from "../ImageGallery/ImageGallery.jsx";

function PostBody({ description, images }) {
  if (!description?.trim() && !images?.length) return null;
  return (
    <div className="mt-3">
      {description?.trim() && (
        <p className="whitespace-pre-line break-words text-[15px] leading-relaxed">{description}</p>
      )}
      {images?.length > 0 && (
        <div className="mt-3">
          <ImageGallery images={images} />
        </div>
      )}
    </div>
  );
}

export default PostBody;
