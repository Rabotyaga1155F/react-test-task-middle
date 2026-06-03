const ProductPriceSort = ({ value, onChange }) => {
  return (
    <label className="price-sort">
      Сортировка
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">Без сортировки</option>
        <option value="asc">Цена по возрастанию</option>
        <option value="desc">Цена по убыванию</option>
      </select>
    </label>
  );
};

export default ProductPriceSort;
