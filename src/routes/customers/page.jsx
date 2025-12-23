import { customers } from "@/constants/customers";

const badge = {
  Active: "bg-green-100 text-green-600",
  Pending: "bg-yellow-100 text-yellow-600",
  Blocked: "bg-red-100 text-red-600",
};

const CustomersPage = () => {
  return (
    <div className="flex flex-col gap-y-4">
      <h1 className="title">Customers</h1>

      <div className="card">
        <div className="card-body p-0">
          <table className="table">
            <thead className="table-header">
              <tr>
                <th className="table-head">Name</th>
                <th className="table-head">Email</th>
                <th className="table-head">Status</th>
              </tr>
            </thead>

            <tbody className="table-body">
              {customers.map((c) => (
                <tr key={c.id} className="table-row">
                  <td className="table-cell">{c.name}</td>
                  <td className="table-cell">{c.email}</td>
                  <td className="table-cell">
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-medium ${badge[c.status]}`}
                    >
                      {c.status}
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

export default CustomersPage;
