import { useState } from "react";
import {
  getProductMinPrice,
  isProductAvailable,
} from "../utils/productsUtils.js";

export const useProductFilters = (products) => {
  const [search, setSearch] = useState("");
  const [isAvailableOnly, setIsAvailableOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState("");

  const searchedProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()),
    )
    .filter((product) => {
      if (!isAvailableOnly) {
        return true;
      }

      return isProductAvailable(product);
    })
    .sort((firstProduct, secondProduct) => {
      if (sortOrder === "asc") {
        return (
          getProductMinPrice(firstProduct) - getProductMinPrice(secondProduct)
        );
      }

      if (sortOrder === "desc") {
        return (
          getProductMinPrice(secondProduct) - getProductMinPrice(firstProduct)
        );
      }

      return 0;
    });

  return {
    search,
    setSearch,
    isAvailableOnly,
    setIsAvailableOnly,
    sortOrder,
    setSortOrder,
    searchedProducts,
  };
};
