import { useEffect, useState } from "react";
import { useCartStore } from "../../../../store/cartStore";

export const useAddProductToCart = ({
  product,
  selectedColor,
  selectedSize,
}) => {
  const addCartItem = useCartStore((state) => state.addCartItem);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    setIsAdded(false);
  }, [selectedColor?.id, selectedSize?.id]);

  const handleAddToCart = () => {
    if (!product || !selectedColor || !selectedSize) {
      return;
    }

    addCartItem({
      product,
      color: selectedColor,
      size: selectedSize,
    });
    setIsAdded(true);
  };

  return {
    isAdded,
    handleAddToCart,
  };
};
