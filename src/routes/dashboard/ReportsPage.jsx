import {
  FileText,
  Download,
  TrendingUp,
  Users,
  Package,
  IndianRupee,
} from "lucide-react";

/* Dummy report data */
const reports = [
  {
    id: 1,
    title: "Sales Report",
    description: "Monthly sales performance summary",
    value: "₹12,34,000",
    icon: IndianRupee,
  },
  {
    id: 2,
    title: "Customer Report",
    description: "New and active customers",
    value: "1,254",
    icon: Users,
  },
  {
    id: 3,
    title: "Product Report",
    description: "Top selling products",
    value: "87 Items",
    icon: Package,
  },
  {
    id: 4,
    title: "Growth Report",
    description: "Overall business growth",
    value: "18%",
    icon: TrendingUp,
  },
];

const ReportsPage = () => {
  return (
    <div className="flex flex-col gap-y-8">
      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Reports
        </h1>
        <p className="text-sm text-slate-500">
          Business insights and performance reports
        </p>
      </div>

      {/* ================= REPORT CARDS ================= */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reports.map((r) => (
          <div
            key={r.id}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-blue-500/10 blur-2xl group-hover:bg-blue-500/20" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-blue-500/10 p-2 text-blue-600">
                  <r.icon size={22} />
                </div>
                <FileText className="text-slate-400" />
              </div>

              <p className="mt-4 text-lg font-bold">{r.title}</p>
              <p className="text-sm text-slate-500">{r.description}</p>

              <p className="mt-4 text-2xl font-extrabold text-slate-900 dark:text-white">
                {r.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ================= REPORTS TABLE ================= */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <div className="border-b border-slate-200 p-5 dark:border-slate-800">
          <p className="text-lg font-bold">Available Reports</p>
        </div>

        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-100 dark:bg-slate-900">
              <tr>
                <th className="p-4 text-left">Report Name</th>
                <th className="p-4 text-left">Type</th>
                <th className="p-4 text-left">Generated On</th>
                <th className="p-4 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {reports.map((r) => (
                <tr
                  key={r.id}
                  className="border-t transition hover:bg-slate-50 dark:hover:bg-slate-900"
                >
                  <td className="p-4 font-medium">{r.title}</td>
                  <td className="p-4">Monthly</td>
                  <td className="p-4">22 Dec 2025</td>
                  <td className="p-4">
                    <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700">
                      <Download size={14} />
                      Download
                    </button>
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

export default ReportsPage;
