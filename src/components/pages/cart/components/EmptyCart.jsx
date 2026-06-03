import { Link } from "react-router-dom";

const EmptyCart = () => {
  return (
    <main className="page">
      <Link className="home-link" to="/">
        На главную
      </Link>
      <h1>Корзина</h1>
      <p>Корзина пустая</p>
    </main>
  );
};

export default EmptyCart;
