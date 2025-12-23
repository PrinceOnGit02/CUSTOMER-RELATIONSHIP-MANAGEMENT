import { products } from "@/constants/products";
import { ShoppingCart, PencilLine, Trash } from "lucide-react";

/* INR formatter */
const formatINR = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

const ProductsPage = () => {
  return (
    <div className="flex flex-col gap-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Products
        </h1>
        <p className="text-sm text-slate-500">
          Manage your inventory and pricing
        </p>
      </div>

      {/* ================= PRODUCT GRID ================= */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <div
            key={p.id}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-950"
          >
            {/* image */}
            <div className="relative h-44 overflow-hidden bg-slate-100 dark:bg-slate-900">
              <img
                src={`https://picsum.photos/seed/${p.id}/400/300`}
                alt={p.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* content */}
            <div className="p-5">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {p.name}
              </h3>

              <p className="mt-1 text-xl font-extrabold text-blue-600">
                {formatINR(p.price)}
              </p>

              <span
                className={`mt-3 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                  p.stock === "In Stock"
                    ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                    : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                }`}
              >
                {p.stock}
              </span>

              {/* actions */}
              <div className="mt-5 flex items-center justify-between">
                <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">
                  <ShoppingCart size={16} />
                  Add
                </button>

                <div className="flex items-center gap-2">
                  <button className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-100 dark:hover:bg-blue-900/30">
                    <PencilLine size={18} />
                  </button>
                  <button className="rounded-lg p-2 text-red-600 transition hover:bg-red-100 dark:hover:bg-red-900/30">
                    <Trash size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* gradient hover */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-600/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
