import { useEffect, useState } from "react";
import { getProducts } from "../../../../services/api";

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const productsList = await getProducts();

        setProducts(productsList);
      } catch (error) {
        setError(error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  return {
    products,
    isLoading,
    error,
  };
};
