import { useState } from "react";
import { ArrowLeft, Save, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";

const NewCustomerPage = () => {
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    status: "Active",
    address: "",
  });

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔴 API integration later
    console.log("New Customer:", customer);

    navigate("/customers");
  };

  return (
    <div className="flex max-w-3xl flex-col gap-y-8">
      {/* ================= HEADER ================= */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="rounded-lg p-2 transition hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <ArrowLeft size={22} />
        </button>

        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Add New Customer
          </h1>
          <p className="text-sm text-slate-500">
            Create and manage customer details
          </p>
        </div>
      </div>

      {/* ================= FORM CARD ================= */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          {/* Name */}
          <div>
            <label className="mb-1 block text-sm font-semibold">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={customer.name}
              onChange={handleChange}
              placeholder="e.g. Rahul Sharma"
              required
              className="w-full rounded-lg border border-slate-300 bg-transparent px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700"
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-1 block text-sm font-semibold">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={customer.email}
              onChange={handleChange}
              placeholder="rahul@gmail.com"
              required
              className="w-full rounded-lg border border-slate-300 bg-transparent px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="mb-1 block text-sm font-semibold">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={customer.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full rounded-lg border border-slate-300 bg-transparent px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700"
            />
          </div>

          {/* Status */}
          <div>
            <label className="mb-1 block text-sm font-semibold">
              Status
            </label>
            <select
              name="status"
              value={customer.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 bg-transparent px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700"
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          {/* Address */}
          <div>
            <label className="mb-1 block text-sm font-semibold">
              Address
            </label>
            <textarea
              name="address"
              value={customer.address}
              onChange={handleChange}
              rows={4}
              placeholder="Customer full address"
              className="w-full resize-none rounded-lg border border-slate-300 bg-transparent px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700"
            />
          </div>

          {/* ================= ACTIONS ================= */}
          <div className="flex items-center justify-end gap-4 border-t pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => navigate("/customers")}
              className="rounded-lg px-4 py-2 font-semibold text-slate-600 transition hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-700"
            >
              <Save size={18} />
              Save Customer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewCustomerPage;
