function ImageCard({ url, title, description }) {
  return (
    <figure className="image-card">
      <div className="image-card__media">
        <img src={url} alt={title} loading="lazy" />
      </div>
      <figcaption className="image-card__body">
        <h3 className="image-card__title">{title}</h3>
        <p className="image-card__description">{description}</p>
      </figcaption>
    </figure>
  );
}

export default ImageCard;