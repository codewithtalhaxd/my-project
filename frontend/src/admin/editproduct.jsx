import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate, useParams } from "react-router";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    desc: "",
    price: "",
    categories: "",
    image: "",
    stock: "",
  });


  const allowedFields = ["title", "desc", "price", "categories", "image", "stock"];

  const loadProduct = async () => {
    try {
      const res = await api.get("/products");
      const product = res.data.find((item) => item._id === id);
      if (product) {
        setForm({
          title: product.title || "",
          desc: product.desc || "",
          price: product.price ?? "",
          categories: Array.isArray(product.categories)
            ? product.categories.join(", ")
            : product.categories || "",
          image: product.image || "",
          stock: product.stock ?? "",
        });
      }
    } catch (error) {
      console.error("Error loading product:", error);
    }
  };

  useEffect(() => {
    loadProduct();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        categories: form.categories
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      };

      await api.put(`/products/${id}`, payload);
      alert("Product updated successfully");
      navigate("/admin/products");
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Error updating product");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-4 bg-white rounded shadow">
        <h2 className="text-2xl font-bold text-center">Edit Product</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          {allowedFields.map((key) => (
            <input
              key={key}
              name={key}
              value={form[key]}
              onChange={handleChange}
              placeholder={key}
              className="w-full px-3 py-2 border rounded"
            />
          ))}

          <button
            type="submit"
            className="w-full py-2 font-semibold text-white bg-green-600 rounded hover:bg-green-700"
          >
            Update Product
          </button>
        </form>
      </div>
    </div>
  );
}