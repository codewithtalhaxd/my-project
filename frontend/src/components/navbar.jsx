import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import api from "../api/axios";

export default function Navbar() {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const userId = localStorage.getItem("userId");

  const loadCart = async () => {
    if (!userId) {
      setCartCount(0);
      return;
    }

    try {
      const res = await api.get(`/cart/${userId}`);
      const items = res.data?.items || [];
      const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalQty);
    } catch (error) {
      console.error("Error loading cart count:", error);
    }
  };

  useEffect(() => {
    loadCart();

    const handleCartUpdate = () => {
      loadCart();
    };

    window.addEventListener("cart-updated", handleCartUpdate);
    return () => {
      window.removeEventListener("cart-updated", handleCartUpdate);
    };
  }, [userId]);

  const handleLogout = () => {
    localStorage.clear();
    setCartCount(0);
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b mb-4">
      <Link to="/home" className="text-xl font-bold">
     XD STORE
      </Link>

      <div className="flex items-center gap-5">
        <Link to="/cart" className="relative text-lg font-medium">
          Cart
          {cartCount > 0 && (
            <span className="ml-1 inline-flex items-center justify-center rounded-full bg-blue-600 px-2 py-0.5 text-xs text-white">
              {cartCount}
            </span>
          )}
        </Link>

        {!userId ? (
          <>
            <Link
              to="/login"
              className="px-3 py-1.5 border rounded text-sm"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-3 py-1.5 bg-blue-600 text-white rounded text-sm"
            >
              Signup
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 bg-red-600 text-white rounded text-sm"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}