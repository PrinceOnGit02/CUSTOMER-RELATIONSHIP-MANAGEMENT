import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import { useTheme } from "@/hooks/use-theme";
import { overviewData, recentSalesData, topProducts } from "@/constants";
import { Footer } from "@/layouts/footer";

import {
  CreditCard,
  DollarSign,
  Package,
  PencilLine,
  Star,
  Trash,
  TrendingUp,
  Users,
} from "lucide-react";

/* INR formatter */
const formatINR = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

const DashboardPage = () => {
  const { theme } = useTheme();

  const stats = [
    {
      title: "Total Products",
      value: "25,154",
      percent: "25%",
      icon: Package,
    },
    {
      title: "Total Paid Orders",
      value: formatINR(1600000),
      percent: "12%",
      icon: DollarSign,
    },
    {
      title: "Total Customers",
      value: "15.4k",
      percent: "15%",
      icon: Users,
    },
    {
      title: "Total Sales",
      value: formatINR(1234000),
      percent: "19%",
      icon: CreditCard,
    },
  ];

  return (
    <div className="flex flex-col gap-y-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        Dashboard
      </h1>

      {/* ================= STAT CARDS ================= */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.title}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-blue-500/10 blur-2xl group-hover:bg-blue-500/20" />

            <div className="relative p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  {item.title}
                </p>
                <div className="rounded-xl bg-blue-500/10 p-2 text-blue-600">
                  <item.icon size={22} />
                </div>
              </div>

              <p className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white">
                {item.value}
              </p>

              <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-green-600">
                <TrendingUp size={16} />
                {item.percent} increase
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ================= GRAPH + RECENT SALES ================= */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-7">
        {/* Revenue Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950 lg:col-span-4">
          <div className="border-b border-slate-200 p-5 dark:border-slate-800">
            <p className="text-lg font-bold">Revenue Overview</p>
            <p className="text-sm text-slate-500">
              Monthly revenue performance
            </p>
          </div>

          <div className="p-4">
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={overviewData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.05} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={theme === "light" ? "#e5e7eb" : "#334155"}
                />

                <XAxis
                  dataKey="name"
                  stroke={theme === "light" ? "#475569" : "#94a3b8"}
                />

                <YAxis
                  tickFormatter={(v) => `₹${v / 1000}k`}
                  stroke={theme === "light" ? "#475569" : "#94a3b8"}
                />

                <Tooltip
                  formatter={(value) => formatINR(value)}
                  contentStyle={{
                    backgroundColor:
                      theme === "light" ? "#ffffff" : "#020617",
                    borderRadius: "12px",
                    border: "1px solid #e5e7eb",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#2563eb"
                  strokeWidth={2}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Sales */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950 lg:col-span-3">
          <div className="border-b border-slate-200 p-5 dark:border-slate-800">
            <p className="text-lg font-bold">Recent Sales</p>
          </div>

          <div className="h-[320px] overflow-auto p-4">
            {recentSalesData.map((sale) => (
              <div
                key={sale.id}
                className="flex items-center justify-between rounded-xl px-4 py-3 transition hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={`https://ui-avatars.com/api/?name=${sale.name}&background=2563eb&color=fff`}
                    className="size-11 rounded-full ring-2 ring-blue-500/30"
                  />
                  <div>
                    <p className="font-medium">{sale.name}</p>
                    <p className="text-sm text-slate-500">{sale.email}</p>
                  </div>
                </div>
                <p className="font-semibold">
                  {formatINR(sale.total)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= TOP PRODUCTS ================= */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <div className="border-b border-slate-200 p-5 dark:border-slate-800">
          <p className="text-lg font-bold">Top Orders</p>
        </div>

        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-100 dark:bg-slate-900">
              <tr>
                <th className="p-4 text-left">#</th>
                <th className="p-4 text-left">Product</th>
                <th className="p-4 text-left">Price</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Rating</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {topProducts.map((product) => (
                <tr
                  key={product.number}
                  className="border-t transition hover:bg-slate-50 dark:hover:bg-slate-900"
                >
                  <td className="p-4">{product.number}</td>

                  <td className="p-4">
                    <div className="flex gap-4">
                      <img
                        src={`https://picsum.photos/seed/${product.number}/80/80`}
                        className="size-14 rounded-xl border p-1"
                      />
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-xs text-slate-500">
                          {product.description}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="p-4">
                    {formatINR(product.price * 80)}
                  </td>

                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        product.status === "In Stock"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>

                  <td className="p-4 flex items-center gap-2">
                    <Star
                      size={16}
                      className="fill-yellow-500 stroke-yellow-500"
                    />
                    {product.rating}
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <button className="rounded-lg p-2 text-blue-600 hover:bg-blue-100">
                        <PencilLine size={16} />
                      </button>
                      <button className="rounded-lg p-2 text-red-600 hover:bg-red-100">
                        <Trash size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-10 border-t pt-6">
        <Footer />
      </div>
    </div>
  );
};

export default DashboardPage;
