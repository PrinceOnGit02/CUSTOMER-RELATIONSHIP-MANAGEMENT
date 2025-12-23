import {
  Home,
  ChartColumn,
  NotepadText,
  Users,
  UserPlus,
  UserCheck,
  Package,
  PackagePlus,
  ShoppingBag,
  Settings,
} from "lucide-react";

export const navbarLinks = [
  {
    title: "Dashboard",
    links: [
      {
        label: "Dashboard",
        icon: Home,
        path: "/",
      },
      {
        label: "Analytics",
        icon: ChartColumn,
        path: "/analytics",
      },
      {
        label: "Reports",
        icon: NotepadText,
        path: "/reports",
      },
    ],
  },
  {
    title: "Customers",
    links: [
      {
        label: "Customers",
        icon: Users,
        path: "/customers",
      },
      {
        label: "New Customer",
        icon: UserPlus,
        path: "/new-customer",
      },
      {
        label: "Verified Customers",
        icon: UserCheck,
        path: "/verified-customers",
      },
    ],
  },
  {
    title: "Products",
    links: [
      {
        label: "Products",
        icon: Package,
        path: "/products",
      },
      {
        label: "New Product",
        icon: PackagePlus,
        path: "/new-product",
      },
      {
        label: "Inventory",
        icon: ShoppingBag,
        path: "/inventory",
      },
    ],
  },
  {
    title: "Settings",
    links: [
      {
        label: "Settings",
        icon: Settings,
        path: "/settings",
      },
    ],
  },
];
