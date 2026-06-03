import { useEffect, useState } from "react";

export const useProductImages = ({ selectedColor, selectedColorParam }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [selectedColorParam]);

  const safeActiveImageIndex = selectedColor?.images[activeImageIndex]
    ? activeImageIndex
    : 0;
  const activeImage = selectedColor?.images[safeActiveImageIndex];

  return {
    activeImage,
    safeActiveImageIndex,
    setActiveImageIndex,
  };
};
