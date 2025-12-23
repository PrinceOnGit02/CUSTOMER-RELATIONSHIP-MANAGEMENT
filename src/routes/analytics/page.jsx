import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTheme } from "@/hooks/use-theme";

const data = [
  { month: "Jan", revenue: 120000 },
  { month: "Feb", revenue: 180000 },
  { month: "Mar", revenue: 150000 },
  { month: "Apr", revenue: 220000 },
  { month: "May", revenue: 260000 },
  { month: "Jun", revenue: 310000 },
];

const AnalyticsPage = () => {
  const { theme } = useTheme();

  return (
    <div className="flex flex-col gap-y-4">
      <h1 className="title">Analytics</h1>

      <div className="card">
        <div className="card-header">
          <p className="card-title">Revenue Overview (₹)</p>
        </div>

        <div className="card-body h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="revenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>

              <XAxis
                dataKey="month"
                stroke={theme === "light" ? "#334155" : "#cbd5f5"}
              />
              <YAxis
                tickFormatter={(v) => `₹${v / 1000}k`}
                stroke={theme === "light" ? "#334155" : "#cbd5f5"}
              />
              <Tooltip formatter={(v) => `₹${v.toLocaleString("en-IN")}`} />

              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#22c55e"
                fill="url(#revenue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
