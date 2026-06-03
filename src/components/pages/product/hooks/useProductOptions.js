import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export const useProductOptions = ({ product, sizes, isSizesLoading }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedColorParam = searchParams.get("color");

  useEffect(() => {
    if (!product || isSizesLoading) {
      return;
    }

    const colorId = Number(searchParams.get("color"));
    const sizeId = Number(searchParams.get("size"));
    const color =
      product.colors.find((color) => color.id === colorId) || product.colors[0];
    const isSizeValid =
      color.sizes.includes(sizeId) && sizes.some((size) => size.id === sizeId);
    const nextSearchParams = new URLSearchParams(searchParams);
    let updSearchParams = false;

    if (searchParams.get("color") !== String(color.id)) {
      nextSearchParams.set("color", String(color.id));
      updSearchParams = true;
    }

    if (searchParams.get("size") && !isSizeValid) {
      nextSearchParams.delete("size");
      updSearchParams = true;
    }

    if (updSearchParams) {
      setSearchParams(nextSearchParams, { replace: true });
    }
  }, [product, sizes, isSizesLoading, searchParams, setSearchParams]);

  if (!product) {
    return {
      selectedColor: null,
      selectedSize: null,
      selectedColorParam,
      handleColorSelect: () => {},
      handleSizeSelect: () => {},
    };
  }

  const selectedColor =
    product.colors.find(
      (color) => color.id === Number(searchParams.get("color")),
    ) || product.colors[0];
  const selectedSize = sizes.find(
    (size) =>
      size.id === Number(searchParams.get("size")) &&
      selectedColor.sizes.includes(size.id),
  );

  const updateSelectedOptions = ({ colorId, sizeId }) => {
    const nextSearchParams = new URLSearchParams(searchParams);

    nextSearchParams.set("color", String(colorId));

    if (sizeId) {
      nextSearchParams.set("size", String(sizeId));
    } else {
      nextSearchParams.delete("size");
    }

    setSearchParams(nextSearchParams);
  };

  const handleColorSelect = (colorId) => {
    updateSelectedOptions({ colorId });
  };

  const handleSizeSelect = (sizeId) => {
    updateSelectedOptions({ colorId: selectedColor.id, sizeId });
  };

  return {
    selectedColor,
    selectedSize,
    selectedColorParam,
    handleColorSelect,
    handleSizeSelect,
  };
};
