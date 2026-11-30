import ImageCard from "./ImageCard";

function ImageGallery({ images, heading }) {
  return (
    <>
      {heading && <h2 className="gallery__heading">{heading}</h2>}
      <div className="gallery__grid">
        {images.map((image) => (
          <ImageCard
            key={image.id}
            url={image.url}
            title={image.title}
            description={image.description}
          />
        ))}
      </div>
    </>
  );
}

export default ImageGallery;