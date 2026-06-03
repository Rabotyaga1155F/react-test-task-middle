import { Route, Routes, useParams } from "react-router-dom";
import RootLayout from "../components/layouts/root/RootLayout";
import CartPage from "../components/pages/cart/CartPage";
import ProductPage from "../components/pages/product/ProductPage";
import ProductsPage from "../components/pages/products/ProductsPage";

const ProductRoute = () => {
  const { productId } = useParams();

  return <ProductPage productId={productId} />;
};

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<ProductsPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="products/:productId" element={<ProductRoute />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;
