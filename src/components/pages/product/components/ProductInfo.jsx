import { getProductMinPrice } from "../../products/utils/productsUtils";

const ProductInfo = ({ product, selectedColor }) => {
  return (
    <>
      <p>Бренд: {product.brand}</p>
      <p>Категория: {product.categoryId}</p>
      <p>Цена от: {getProductMinPrice(product)} ₽</p>
      <p>{selectedColor.description}</p>
      <p>Цена выбранного цвета: {selectedColor.price} ₽</p>
    </>
  );
};

export default ProductInfo;
