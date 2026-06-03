const CartItem = ({ item, onQuantityChange, onRemove }) => {
  return (
    <li>
      <img src={item.image} alt={item.productName} />
      <div className="cart-item-info">
        <h2>{item.productName}</h2>
        <p>Цвет: {item.colorName}</p>
        <p>Размер: {item.sizeName}</p>
        <p>Цена: {item.price} ₽</p>
        <p>Сумма позиции: {item.price * item.quantity} ₽</p>
        <div className="cart-item-actions">
          <button
            type="button"
            onClick={() => onQuantityChange(item.id, item.quantity - 1)}
          >
            -
          </button>
          <input
            min="1"
            type="number"
            value={item.quantity}
            onChange={(event) =>
              onQuantityChange(item.id, Number(event.target.value))
            }
          />
          <button
            type="button"
            onClick={() => onQuantityChange(item.id, item.quantity + 1)}
          >
            +
          </button>
          <button type="button" onClick={() => onRemove(item.id)}>
            Удалить
          </button>
        </div>
      </div>
    </li>
  );
};

export default CartItem;
