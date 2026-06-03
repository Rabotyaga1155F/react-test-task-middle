import { Outlet } from "react-router-dom";
import Header from "../../header/Header";

const RootLayout = () => {
  return (
    <div className="app">
      <Header />
      <Outlet />
    </div>
  );
};

export default RootLayout;
