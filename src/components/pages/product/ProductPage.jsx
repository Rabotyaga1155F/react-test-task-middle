import { Link } from "react-router-dom";
import ProductColorSelector from "./components/ProductColorSelector";
import ProductGallery from "./components/ProductGallery";
import ProductInfo from "./components/ProductInfo";
import ProductSizeSelector from "./components/ProductSizeSelector";
import { useAddProductToCart } from "./hooks/useAddProductToCart";
import { useProductImages } from "./hooks/useProductImages";
import { useProductOptions } from "./hooks/useProductOptions";
import { useProduct } from "./hooks/useProduct";
import { useSizes } from "./hooks/useSizes";

const ProductPage = ({ productId }) => {
  const { product, isLoading, error } = useProduct(productId);
  const { sizes, isLoading: isSizesLoading } = useSizes();
  const {
    selectedColor,
    selectedSize,
    selectedColorParam,
    handleColorSelect,
    handleSizeSelect,
  } = useProductOptions({ product, sizes, isSizesLoading });
  const { activeImage, safeActiveImageIndex, setActiveImageIndex } =
    useProductImages({ selectedColor, selectedColorParam });
  const { isAdded, handleAddToCart } = useAddProductToCart({
    product,
    selectedColor,
    selectedSize,
  });

  if (isLoading || isSizesLoading) {
    return <main className="page">Загрузка</main>;
  }

  if (error || !product) {
    return (
      <main className="page">
        <Link className="home-link" to="/">
          Назад
        </Link>
        <h1>Товар не найден</h1>
      </main>
    );
  }

  return (
    <main className="page">
      <Link className="home-link" to="/">
        Назад
      </Link>

      <h1>{product.name}</h1>

      <section className="product-details">
        <ProductGallery
          productName={product.name}
          selectedColor={selectedColor}
          activeImage={activeImage}
          safeActiveImageIndex={safeActiveImageIndex}
          onImageSelect={setActiveImageIndex}
        />

        <div className="product-details-info">
          <ProductInfo product={product} selectedColor={selectedColor} />
          <ProductColorSelector
            colors={product.colors}
            selectedColor={selectedColor}
            onColorSelect={handleColorSelect}
          />
          <ProductSizeSelector
            sizes={sizes}
            selectedColor={selectedColor}
            selectedSize={selectedSize}
            onSizeSelect={handleSizeSelect}
          />

          <button
            className="add-cart-button"
            disabled={!selectedSize}
            type="button"
            onClick={handleAddToCart}
          >
            Добавить в корзину
          </button>

          {isAdded && <p>Товар добавлен в корзину</p>}
        </div>
      </section>
    </main>
  );
};

export default ProductPage;
