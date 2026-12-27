import { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams } from "react-router";

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  const loadProduct = async () => {
    try {
      const res = await api.get("/products");
      const p = res.data.find((item) => item._id === id);
      setProduct(p);
    } catch (error) {
      console.error("Error loading product:", error);
    }
  };

  useEffect(() => {
    loadProduct();
  }, [id]);

  if (!product) {
    return <p className="p-6 text-center">Loading...</p>;
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-80 object-cover rounded mb-4"
      />
      <h1 className="text-3xl font-bold">{product.title}</h1>
      <p className="text-gray-600 mt-2">{product.desc}</p>
      <p className="text-2xl font-bold text-blue-600 mt-4">
        Rs. {product.price}
      </p>

      <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
        Add to Cart
      </button>
    </div>
  );
}