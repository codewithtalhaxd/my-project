import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";

export default function Cart() {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadCart = async () => {
    if (!userId) {
      setLoading(false);
      return;
    }

    try {
      const res = await api.get(`/cart/${userId}`);
      setCart(res.data);
    } catch (error) {
      console.error("Error loading cart:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, [userId]);

  const removeItem = async (productId) => {
    try {
      await api.post("/cart/remove", { userId, productId });
      await loadCart();
      window.dispatchEvent(new Event("cart-updated"));
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const updateQty = async (productId, quantity) => {
    if (quantity <= 0) {
      await removeItem(productId);
      return;
    }

    try {
      await api.post("/cart/update", { userId, productId, quantity });
      await loadCart();
      window.dispatchEvent(new Event("cart-updated"));
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  if (!userId) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">Your Cart</h1>
        <p>Please login to view and manage your cart.</p>
      </div>
    );
  }

  if (loading) {
    return <p className="p-6">Loading...</p>;
  }

  const items = cart?.items || [];
  const total = items.reduce((sum, item) => {
    const price = item.productId?.price || 0;
    return sum + price * item.quantity;
  }, 0);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => {
            const product = item.productId;
            if (!product) return null;

            return (
              <div
                key={product._id}
                className="flex items-center justify-between border p-4 rounded"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div>
                    <h2 className="font-bold text-lg">{product.title}</h2>
                    <p className="text-gray-600">{product.price}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQty(product._id, item.quantity - 1)}
                    className="px-3 py-1 border rounded cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-2 font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => updateQty(product._id, item.quantity + 1)}
                    className="px-3 py-1 border rounded cursor-pointer"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeItem(product._id)}
                    className="ml-3 px-3 py-1 bg-red-600 text-white rounded cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}

          <div className="text-right text-xl font-bold pt-4 border-t">
            Total: {total.toFixed(2)}
          </div>

          <button
            onClick={() => navigate("/checkout-address")}
            className="w-full bg-blue-600 text-white py-2.5 rounded cursor-pointer hover:bg-blue-700"
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}