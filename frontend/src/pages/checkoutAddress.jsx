import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";

export default function CheckoutAddress() {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveAddress = async (e) => {
    e.preventDefault();
    if (!userId) {
      alert("Please login first");
      return;
    }

    try {
      await api.post("/address/add", {
        ...form,
        user: userId,
        userId,
      });
      navigate("/checkout");
    } catch (error) {
      console.error("Error saving address:", error);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Delivery Address</h1>

      <form onSubmit={saveAddress} className="space-y-3">
        {Object.keys(form).map((key) => (
          <input
            key={key}
            type="text"
            name={key}
            placeholder={key}
            value={form[key]}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />
        ))}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded cursor-pointer hover:bg-blue-700"
        >
          Save Address
        </button>
      </form>
    </div>
  );
}