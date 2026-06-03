import ProductAvailabilityFilter from "./components/ProductAvailabilityFilter";
import ProductPriceSort from "./components/ProductPriceSort";
import ProductsList from "./components/ProductsList";
import ProductSearch from "./components/ProductSearch";
import { useProducts } from "./hooks/useProducts";
import { useProductFilters } from "./hooks/useProductFilters";

const ProductsPage = () => {
  const { products, isLoading, error } = useProducts();
  const {
    search,
    setSearch,
    isAvailableOnly,
    setIsAvailableOnly,
    sortOrder,
    setSortOrder,
    searchedProducts,
  } = useProductFilters(products);

  if (isLoading) {
    return <main className="page">Загрузка</main>;
  }

  if (error) {
    return <main className="page">Не удалось загрузить товары</main>;
  }

  return (
    <main className="page">
      <h1>Список товаров</h1>
      <ProductSearch value={search} onChange={setSearch} />
      <div className="product-filters">
        <ProductAvailabilityFilter
          value={isAvailableOnly}
          onChange={setIsAvailableOnly}
        />
        <ProductPriceSort value={sortOrder} onChange={setSortOrder} />
      </div>
      <ProductsList products={searchedProducts} />
    </main>
  );
};

export default ProductsPage;
