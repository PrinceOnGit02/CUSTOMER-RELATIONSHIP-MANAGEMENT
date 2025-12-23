import { CheckCircle, ShieldCheck, User } from "lucide-react";
import { customers } from "@/constants/customers";

const VerifiedCustomersPage = () => {
  const verifiedCustomers = customers.filter((c) => c.verified);

  return (
    <div className="flex flex-col gap-y-8">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Verified Customers
        </h1>
        <p className="text-sm text-slate-500">
          Customers with verified accounts
        </p>
      </div>

      {/* STATS */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500">
              Total Verified
            </p>
            <ShieldCheck className="text-blue-600" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-blue-600">
            {verifiedCustomers.length}
          </p>
        </div>
      </div>

      {/* TABLE */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <div className="border-b border-slate-200 p-5 dark:border-slate-800">
          <p className="text-lg font-bold">Verified Customer List</p>
        </div>

        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 z-10 bg-slate-100 dark:bg-slate-900">
              <tr>
                <th className="p-4 text-left">#</th>
                <th className="p-4 text-left">Customer</th>
                <th className="p-4 text-left">Email</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Verification</th>
              </tr>
            </thead>

            <tbody>
              {verifiedCustomers.map((c, index) => (
                <tr
                  key={c.id}
                  className="border-t transition hover:bg-slate-50 dark:hover:bg-slate-900"
                >
                  <td className="p-4">{index + 1}</td>

                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30">
                        <User size={18} />
                      </div>
                      <p className="font-medium">{c.name}</p>
                    </div>
                  </td>

                  <td className="p-4">{c.email}</td>

                  <td className="p-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      c.status === "Active"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }`}>
                      {c.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                      <CheckCircle size={14} />
                      Verified
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {verifiedCustomers.length === 0 && (
            <p className="p-6 text-center text-sm text-slate-500">
              No verified customers found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifiedCustomersPage;
