const ProductSizeSelector = ({
  sizes,
  selectedColor,
  selectedSize,
  onSizeSelect,
}) => {
  return (
    <>
      <h2>Размеры</h2>
      <div className="product-option-buttons">
        {sizes.map((size) => {
          const isSizeAvailable = selectedColor.sizes.includes(size.id);

          return (
            <button
              className={size.id === selectedSize?.id ? "active" : ""}
              disabled={!isSizeAvailable}
              key={size.id}
              type="button"
              onClick={() => onSizeSelect(size.id)}
            >
              {size.name}
            </button>
          );
        })}
      </div>
    </>
  );
};

export default ProductSizeSelector;
