const CartSummary = ({
  itemsCount,
  totalPrice,
  appliedPromoCode,
  promo,
  discount,
  finalPrice,
}) => {
  return (
    <>
      {appliedPromoCode && !promo && <p>Промокод не найден</p>}
      {promo && (
        <p>
          Скидка по промокоду {appliedPromoCode}: {discount} ₽
        </p>
      )}

      <p>Товаров: {itemsCount} шт.</p>
      <p>Сумма товаров: {totalPrice} ₽</p>
      <p>Итого: {finalPrice} ₽</p>
    </>
  );
};

export default CartSummary;
