import { createBrowserRouter, Outlet, RouterProvider } from "react-router";
import Navbar from "./components/navbar.jsx";
import Home from "./pages/home.jsx";
import Login from "./pages/login.jsx";
import Signup from "./pages/signup.jsx";
import Product from "./pages/product.jsx";
import Cart from "./pages/cart.jsx";
import CheckoutAddress from "./pages/checkoutAddress.jsx";
import Checkout from "./pages/checkout.jsx";
import ProductList from "./admin/productList.jsx";
import AddProduct from "./admin/AddProduct.jsx";
import EditProduct from "./admin/editproduct.jsx";
import OrderSuccess from "./pages/orderSuccess.jsx";

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/home", element: <Home /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
      { path: "/product/:id", element: <Product /> },
      { path: "/cart", element: <Cart /> },
      { path: "/checkout-address", element: <CheckoutAddress /> },
      { path: "/checkout", element: <Checkout /> },
      { path: "/admin/products", element: <ProductList /> },
      { path: "/admin/products/add", element: <AddProduct /> },
      { path: "/order-success/:id", element: <OrderSuccess /> },
      { path: "/admin/products/update/:id", element: <EditProduct /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}