export const isProductAvailable = (product) =>
  product.colors.some((color) => color.sizes.length > 0);

export const getProductMinPrice = (product) =>
  Math.min(...product.colors.map((color) => Number(color.price)));
