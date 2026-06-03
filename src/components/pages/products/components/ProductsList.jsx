import ProductCard from "./ProductCard";

const ProductsList = ({ products }) => {
  return (
    <ul className="products-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ul>
  );
};

export default ProductsList;
