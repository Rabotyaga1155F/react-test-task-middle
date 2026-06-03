import { useEffect, useState } from "react";
import { getProduct } from "../../../../services/api";

export const useProduct = (productId) => {
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProduct = async () => {
      setIsLoading(true);
      setError(null);
      setProduct(null);

      try {
        const productData = await getProduct(productId);

        setProduct(productData);
      } catch (error) {
        setError(error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProduct();
  }, [productId]);

  return {
    product,
    isLoading,
    error,
  };
};
