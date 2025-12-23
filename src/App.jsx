import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { ThemeProvider } from "@/contexts/theme-context";

import Layout from "@/routes/layout";

// Pages
import DashboardPage from "@/routes/dashboard/page";
import AnalyticsPage from "@/routes/analytics/page";
import CustomersPage from "@/routes/customers/page";
import ProductsPage from "@/routes/products/page";
import SettingsPage from "@/routes/setting/page";

// Simple placeholder pages (jab tak full UI na banaye)
const ReportsPage = () => <h1 className="title">Reports</h1>;
const NewCustomerPage = () => <h1 className="title">New Customer</h1>;
const VerifiedCustomersPage = () => <h1 className="title">Verified Customers</h1>;
const NewProductPage = () => <h1 className="title">New Product</h1>;
const InventoryPage = () => <h1 className="title">Inventory</h1>;

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <DashboardPage />,
        },
        {
          path: "analytics",
          element: <AnalyticsPage />,
        },
        {
          path: "reports",
          element: <ReportsPage />,
        },
        {
          path: "customers",
          element: <CustomersPage />,
        },
        {
          path: "new-customer",
          element: <NewCustomerPage />,
        },
        {
          path: "verified-customers",
          element: <VerifiedCustomersPage />,
        },
        {
          path: "products",
          element: <ProductsPage />,
        },
        {
          path: "new-product",
          element: <NewProductPage />,
        },
        {
          path: "inventory",
          element: <InventoryPage />,
        },
        {
          path: "settings",
          element: <SettingsPage />,
        },
      ],
    },
  ]);

  return (
    <ThemeProvider storageKey="theme">
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
