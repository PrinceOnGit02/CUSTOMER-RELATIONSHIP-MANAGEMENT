import { useState } from "react";
import { Save, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

/* INR formatter */
const formatINR = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

const NewProductPage = () => {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    stock: "In Stock",
    description: "",
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔴 Backend API later connect kar sakte ho
    console.log("New Product:", product);

    navigate("/products"); // after save redirect
  };

  return (
    <div className="flex flex-col gap-y-8 max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="rounded-lg p-2 transition hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <ArrowLeft size={22} />
        </button>

        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Add New Product
          </h1>
          <p className="text-sm text-slate-500">
            Create and manage your product inventory
          </p>
        </div>
      </div>

      {/* Form Card */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Product Name */}
          <div>
            <label className="mb-1 block text-sm font-semibold">
              Product Name
            </label>
            <input
              type="text"
              name="name"
              value={product.name}
              onChange={handleChange}
              placeholder="e.g. Wireless Headphones"
              required
              className="w-full rounded-lg border border-slate-300 bg-transparent px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700"
            />
          </div>

          {/* Price */}
          <div>
            <label className="mb-1 block text-sm font-semibold">
              Price (INR)
            </label>
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              placeholder="₹ 1999"
              required
              className="w-full rounded-lg border border-slate-300 bg-transparent px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700"
            />
            {product.price && (
              <p className="mt-1 text-sm text-slate-500">
                {formatINR(product.price)}
              </p>
            )}
          </div>

          {/* Stock Status */}
          <div>
            <label className="mb-1 block text-sm font-semibold">
              Stock Status
            </label>
            <select
              name="stock"
              value={product.stock}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 bg-transparent px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700"
            >
              <option>In Stock</option>
              <option>Out of Stock</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="mb-1 block text-sm font-semibold">
              Description
            </label>
            <textarea
              name="description"
              value={product.description}
              onChange={handleChange}
              rows={4}
              placeholder="Short product description..."
              className="w-full resize-none rounded-lg border border-slate-300 bg-transparent px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t dark:border-slate-800">
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="rounded-lg px-4 py-2 font-semibold text-slate-600 transition hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-700"
            >
              <Save size={18} />
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewProductPage;
