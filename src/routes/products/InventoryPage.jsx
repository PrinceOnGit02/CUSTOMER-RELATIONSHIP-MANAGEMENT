import { Package, AlertTriangle, Plus } from "lucide-react";
import { products } from "@/constants/products";
import { Link } from "react-router-dom";

/* INR formatter */
const formatINR = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

const InventoryPage = () => {
  const totalProducts = products.length;
  const inStock = products.filter((p) => p.stock === "In Stock").length;
  const outOfStock = products.filter(
    (p) => p.stock === "Out of Stock"
  ).length;

  return (
    <div className="flex flex-col gap-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Inventory
          </h1>
          <p className="text-sm text-slate-500">
            Track stock availability and inventory health
          </p>
        </div>

        <Link
          to="/products/new"
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Product
        </Link>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Total */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500">
              Total Products
            </p>
            <Package className="text-blue-600" />
          </div>
          <p className="mt-3 text-3xl font-extrabold">
            {totalProducts}
          </p>
        </div>

        {/* In Stock */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500">
              In Stock
            </p>
            <Package className="text-green-600" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-green-600">
            {inStock}
          </p>
        </div>

        {/* Out of Stock */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500">
              Out of Stock
            </p>
            <AlertTriangle className="text-red-600" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-red-600">
            {outOfStock}
          </p>
        </div>
      </div>

      {/* ================= INVENTORY TABLE ================= */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <div className="border-b border-slate-200 p-5 dark:border-slate-800">
          <p className="text-lg font-bold">Inventory List</p>
        </div>

        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-100 dark:bg-slate-900">
              <tr>
                <th className="p-4 text-left">#</th>
                <th className="p-4 text-left">Product</th>
                <th className="p-4 text-left">Price</th>
                <th className="p-4 text-left">Stock</th>
                <th className="p-4 text-left">Status</th>
              </tr>
            </thead>

            <tbody>
              {products.map((p, index) => (
                <tr
                  key={p.id}
                  className="border-t transition hover:bg-slate-50 dark:hover:bg-slate-900"
                >
                  <td className="p-4">{index + 1}</td>

                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={`https://picsum.photos/seed/${p.id}/80/80`}
                        className="size-12 rounded-xl border p-1"
                        alt={p.name}
                      />
                      <p className="font-medium">{p.name}</p>
                    </div>
                  </td>

                  <td className="p-4">
                    {formatINR(p.price)}
                  </td>

                  <td className="p-4">
                    {p.stock === "In Stock" ? "Available" : "Unavailable"}
                  </td>

                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        p.stock === "In Stock"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                      }`}
                    >
                      {p.stock}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InventoryPage;
