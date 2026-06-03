const ProductSearch = ({ value, onChange }) => {
  return (
    <input
      className="search-input"
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Поиск по названию"
    />
  );
};

export default ProductSearch;
