import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router";

const CATEGORIES = [
  { label: "All Categories", value: "" },
  { label: "Laptops", value: "Laptops" },
  { label: "Mobiles", value: "Mobiles" },
  { label: "Electronics", value: "Electronics" },
  { label: "Accessories", value: "Accessories" },
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [addingId, setAddingId] = useState(null);
  const [addedId, setAddedId] = useState(null);
  const [toastMsg, setToastMsg] = useState("");

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get(
        `/products?search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`
      );
      setProducts(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error loading products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [search, category]);

  const addToCart = async (product) => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Please login to add item to your cart");
      return;
    }

    setAddingId(product._id);
    try {
      await api.post("/cart/add", { userId, productId: product._id });
      window.dispatchEvent(new Event("cart-updated"));

      setAddedId(product._id);
      setToastMsg(`"${product.title}" added to cart!`);

      setTimeout(() => {
        setAddedId((prev) => (prev === product._id ? null : prev));
      }, 1500);

      setTimeout(() => {
        setToastMsg("");
      }, 2500);
    } catch (error) {
      console.error("Error adding to cart:", error);
    } finally {
      setAddingId(null);
    }
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-medium text-white shadow-xl">
          <span>✓</span>
          <span>{toastMsg}</span>
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                Storefront Catalog
              </span>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Explore Featured Products
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Browse laptops, mobiles, electronics, and accessories with instant cart updates.
              </p>
            </div>

            <div className="text-sm font-medium text-slate-600">
              {loading ? "Updating items..." : `${products.length} items found`}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search products by title..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15 sm:w-52"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.label} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>

            {(search || category) && (
              <button
                type="button"
                onClick={resetFilters}
                className="cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="animate-pulse rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="mb-4 h-44 w-full rounded-xl bg-slate-200" />
                <div className="mb-2 h-5 w-2/3 rounded bg-slate-200" />
                <div className="mb-4 h-4 w-1/3 rounded bg-slate-200" />
                <div className="h-10 w-full rounded-xl bg-slate-200" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
            <h2 className="text-lg font-semibold text-slate-800">No products found</h2>
            <p className="mt-1 text-sm text-slate-500">
              Try changing your search keyword or category filter.
            </p>
            {(search || category) && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 cursor-pointer rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const isAdding = addingId === product._id;
              const isAdded = addedId === product._id;
              const primaryCategory = Array.isArray(product.categories)
                ? product.categories[0]
                : product.categories;

              return (
                <div
                  key={product._id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <Link to={`/product/${product._id}`} className="block">
                    <div className="relative mb-4 h-44 w-full overflow-hidden rounded-xl bg-slate-100">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex items-start justify-between gap-2">
                      <h2 className="line-clamp-1 text-base font-bold text-slate-900 group-hover:text-blue-600">
                        {product.title}
                      </h2>
                      {primaryCategory && (
                        <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                          {primaryCategory}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-lg font-extrabold text-slate-900">
                      {Number(product.price).toLocaleString()}
                    </p>
                  </Link>

                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    disabled={isAdding}
                    className={`mt-4 w-full cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-70 ${
                      isAdded
                        ? "bg-emerald-600 hover:bg-emerald-700"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    {isAdding
                      ? "Adding..."
                      : isAdded
                      ? "Added ✓"
                      : "Add to Cart"}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}