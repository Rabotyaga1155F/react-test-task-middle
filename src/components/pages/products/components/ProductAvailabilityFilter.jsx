const ProductAvailabilityFilter = ({ value, onChange }) => {
  return (
    <label className="availability-filter">
      <input
        type="checkbox"
        checked={value}
        onChange={(event) => onChange(event.target.checked)}
      />
      В наличии
    </label>
  );
};

export default ProductAvailabilityFilter;
