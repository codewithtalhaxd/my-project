import { useParams } from "react-router";

export default function OrderSuccess() {
  const { id } = useParams();

  const goHome = () => {
    window.location.href = "/home";
  };

  return (
    <div className="max-w-xl mx-auto p-8 mt-10 border rounded text-center space-y-4">
      <h1 className="text-2xl font-bold text-green-600">
        Order Placed Successfully!
      </h1>

      <p className="mt-4 text-gray-700">
        Your Order ID:{" "}
        <span className="font-semibold text-black">{id}</span>
      </p>

      <button
        type="button"
        onClick={goHome}
        className="mt-4 bg-blue-600 text-white px-5 py-2 rounded cursor-pointer hover:bg-blue-700"
      >
        Continue Shopping
      </button>
    </div>
  );
}