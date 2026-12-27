import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";

export default function Checkout() {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }

    const loadCheckoutData = async () => {
      try {
        const [cartRes, addrRes] = await Promise.all([
          api.get(`/cart/${userId}`),
          api.get(`/address/${userId}`),
        ]);

        setCart(cartRes.data);
        const list = Array.isArray(addrRes.data) ? addrRes.data : [];
        setAddresses(list);
        if (list.length > 0) {
          setSelectedAddress(list[0]);
        }
      } catch (error) {
        console.error("Error loading checkout data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadCheckoutData();
  }, [userId, navigate]);

  const placeOrder = async () => {
    if (!selectedAddress) {
      alert("Please select an address");
      return;
    }

    setPlacing(true);
    try {
      const res = await api.post("/order/place", {
        userId,
        address: selectedAddress,
      });

      window.dispatchEvent(new Event("cart-updated"));
      const orderId = res.data?.orderId || res.data?.order?._id || "";
      navigate(orderId ? `/order-success/${orderId}` : "/order-success/placed");
    } catch (error) {
      console.error("Error placing order:", error);
      alert(error.response?.data?.message || "Failed to place order");
    } finally {
      setPlacing(false);
    }
  };

  if (!userId) {
    return null;
  }

  if (loading || !cart) {
    return <p className="p-6">Loading...</p>;
  }

  const items = cart?.items || [];
  const total = items.reduce((sum, item) => {
    const price = item.productId?.price || 0;
    return sum + price * item.quantity;
  }, 0);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Checkout</h1>

      <div className="border p-4 rounded space-y-3">
        <h2 className="text-lg font-semibold mb-2">Select Address</h2>
        {addresses.length === 0 ? (
          <p className="text-gray-600">No saved address found.</p>
        ) : (
          addresses.map((addr) => (
            <label
              key={addr._id}
              className="flex items-start gap-3 border p-3 rounded cursor-pointer"
            >
              <input
                type="radio"
                name="address"
                checked={selectedAddress?._id === addr._id}
                onChange={() => setSelectedAddress(addr)}
                className="mt-1"
              />
              <div>
                <strong className="block">{addr.fullName}</strong>
                <p className="text-sm text-gray-600">
                  {addr.addressLine}, {addr.city}, {addr.state} - {addr.pincode}
                </p>
                <p className="text-sm text-gray-600">{addr.phone}</p>
              </div>
            </label>
          ))
        )}
      </div>

      <div className="border p-4 rounded space-y-3">
        <h2 className="text-lg font-semibold">Order Summary</h2>
        <p className="text-xl font-bold">Total Amount: {total.toFixed(2)}</p>
        <button
          type="button"
          onClick={placeOrder}
          disabled={placing || items.length === 0}
          className="bg-green-600 text-white px-5 py-2 rounded cursor-pointer hover:bg-green-700 disabled:opacity-60"
        >
          {placing ? "Placing Order..." : "Place Order"}
        </button>
      </div>
    </div>
  );
}