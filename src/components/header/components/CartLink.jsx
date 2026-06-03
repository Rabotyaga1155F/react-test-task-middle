import { Link } from "react-router-dom";
import {
  selectCartItemsCount,
  selectCartTotalPrice,
  useCartStore,
} from "../../../store/cartStore";

const CartLink = () => {
  const itemsCount = useCartStore(selectCartItemsCount);
  const totalPrice = useCartStore(selectCartTotalPrice);

  return (
    <Link className="cart-link" to="/cart">
      Корзина: {itemsCount} шт. / {totalPrice} ₽
    </Link>
  );
};

export default CartLink;
