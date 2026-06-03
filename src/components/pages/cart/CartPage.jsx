import { Link } from "react-router-dom";
import CartList from "./components/CartList";
import CartSummary from "./components/CartSummary";
import EmptyCart from "./components/EmptyCart";
import PromoCodeForm from "./components/PromoCodeForm";
import { useCartPage } from "./hooks/useCartPage";

const CartPage = () => {
  const {
    items,
    itemsCount,
    totalPrice,
    promoCode,
    setPromoCode,
    appliedPromoCode,
    promo,
    discount,
    finalPrice,
    handleApplyPromoCode,
    updateCartItemQuantity,
    removeCartItem,
  } = useCartPage();

  if (items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <main className="page">
      <Link className="home-link" to="/">
        На главную
      </Link>
      <h1>Корзина</h1>

      <CartList
        items={items}
        onQuantityChange={updateCartItemQuantity}
        onRemove={removeCartItem}
      />

      <PromoCodeForm
        promoCode={promoCode}
        onPromoCodeChange={setPromoCode}
        onApplyPromoCode={handleApplyPromoCode}
      />

      <CartSummary
        itemsCount={itemsCount}
        totalPrice={totalPrice}
        appliedPromoCode={appliedPromoCode}
        promo={promo}
        discount={discount}
        finalPrice={finalPrice}
      />
    </main>
  );
};

export default CartPage;
