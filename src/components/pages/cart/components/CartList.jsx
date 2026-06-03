import CartItem from "./CartItem";

const CartList = ({ items, onQuantityChange, onRemove }) => {
  return (
    <ul className="cart-list">
      {items.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          onQuantityChange={onQuantityChange}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
};

export default CartList;
