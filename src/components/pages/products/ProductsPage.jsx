import ProductCard from "./components/ProductCard"
import { useProducts } from "./hooks/useProducts"

const ProductsPage = () => {
  const { products, isLoading } = useProducts()

  if (isLoading) {
    return <main className="page">Загрузка</main>
  }

  return (
    <main className="page">
      <h1>Список товаров</h1>

      <ul className="products-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </main>
  )
}

export default ProductsPage
