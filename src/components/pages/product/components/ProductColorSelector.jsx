const ProductColorSelector = ({ colors, selectedColor, onColorSelect }) => {
  return (
    <>
      <h2>Цвета</h2>
      <div className="product-option-buttons">
        {colors.map((color) => (
          <button
            className={color.id === selectedColor.id ? "active" : ""}
            key={color.id}
            type="button"
            onClick={() => onColorSelect(color.id)}
          >
            {color.name}
          </button>
        ))}
      </div>
    </>
  );
};

export default ProductColorSelector;
