import { create } from "zustand";
import { persist } from "zustand/middleware";

export const selectCartItemsCount = (state) =>
  state.items.reduce((total, item) => total + item.quantity, 0);

export const selectCartTotalPrice = (state) =>
  state.items.reduce((total, item) => total + item.price * item.quantity, 0);

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],
      addCartItem: ({ product, color, size }) => {
        const itemId = `${product.id}-${color.id}-${size.id}`;

        set((state) => {
          const existingItem = state.items.find((item) => item.id === itemId);

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.id === itemId
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                id: itemId,
                productId: product.id,
                productName: product.name,
                colorId: color.id,
                colorName: color.name,
                sizeId: size.id,
                sizeName: size.name,
                price: Number(color.price),
                image: color.images[0],
                quantity: 1,
              },
            ],
          };
        });
      },
      updateCartItemQuantity: (itemId, quantity) => {
        const nextQuantity = Math.max(1, quantity);

        set((state) => ({
          items: state.items.map((item) =>
            item.id === itemId ? { ...item, quantity: nextQuantity } : item,
          ),
        }));
      },
      removeCartItem: (itemId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== itemId),
        }));
      },
    }),
    {
      name: "cart",
    },
  ),
);
