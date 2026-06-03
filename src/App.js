import { BrowserRouter } from "react-router-dom";
import AppRouter from "./router/router";

export default function App() {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
}
