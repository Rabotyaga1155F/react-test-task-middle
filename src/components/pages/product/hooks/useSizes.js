import { useEffect, useState } from "react";
import { getSizes } from "../../../../services/api";

export const useSizes = () => {
  const [sizes, setSizes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSizes = async () => {
      try {
        const sizesData = await getSizes();

        setSizes(sizesData);
      } finally {
        setIsLoading(false);
      }
    };

    loadSizes();
  }, []);

  return {
    sizes,
    isLoading,
  };
};
