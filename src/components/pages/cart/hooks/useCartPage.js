import { useState } from "react";
import {
  selectCartItemsCount,
  selectCartTotalPrice,
  useCartStore,
} from "../../../../store/cartStore";
import { PROMO_CODES } from "../constants/promoCodes";

export const useCartPage = () => {
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromoCode, setAppliedPromoCode] = useState("");
  const items = useCartStore((state) => state.items);
  const itemsCount = useCartStore(selectCartItemsCount);
  const totalPrice = useCartStore(selectCartTotalPrice);
  const updateCartItemQuantity = useCartStore(
    (state) => state.updateCartItemQuantity,
  );
  const removeCartItem = useCartStore((state) => state.removeCartItem);
  const promo = PROMO_CODES[appliedPromoCode];
  const discount = promo ? Math.round((totalPrice * promo) / 100) : 0;
  const finalPrice = totalPrice - discount;

  const handleApplyPromoCode = () => {
    setAppliedPromoCode(promoCode.trim().toUpperCase());
  };

  return {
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
  };
};
