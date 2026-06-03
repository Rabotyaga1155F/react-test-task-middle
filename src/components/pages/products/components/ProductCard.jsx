import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const firstColor = product.colors[0];

  return (
    <li className="product-item">
      <Link className="product-item-link" to={`/products/${product.id}`}>
        <img
          src={firstColor.images[0]}
          alt={product.name}
          width="120"
          height="120"
        />
        <div className="product-item-content">
          <h2>{product.name}</h2>
          <p>{product.brand}</p>
          <p>{firstColor.price} ₽</p>
        </div>
      </Link>
    </li>
  );
};

export default ProductCard;
