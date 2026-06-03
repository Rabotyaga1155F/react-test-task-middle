const ProductGallery = ({
  productName,
  selectedColor,
  activeImage,
  safeActiveImageIndex,
  onImageSelect,
}) => {
  return (
    <div className="product-details-images">
      <img
        className="product-details-main-image"
        src={activeImage}
        alt={productName}
      />

      <div className="product-details-thumbs">
        {selectedColor.images.map((image, index) => (
          <button
            className={index === safeActiveImageIndex ? "active" : ""}
            key={image}
            type="button"
            onClick={() => onImageSelect(index)}
          >
            <img src={image} alt={productName} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;
