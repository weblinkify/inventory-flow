import Sidebar from "../components/Sidebar";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from "recharts";

type Product = {
  id: string;
  name: string;
  stock: number;
  price: number;
  category: string;
};

type Order = {
  id: string;
  type: "sale" | "purchase";
  amount: number;
};

export default function Dashboard() {
  // ---------------- DATA ----------------
  const products: Product[] = [
    { id: "1", name: "Laptop", stock: 12, price: 1200, category: "Electronics" },
    { id: "2", name: "iPhone", stock: 5, price: 999, category: "Electronics" },
    { id: "3", name: "Chair", stock: 2, price: 150, category: "Furniture" },
    { id: "4", name: "Keyboard", stock: 30, price: 80, category: "Accessories" },
    { id: "5", name: "Monitor", stock: 7, price: 300, category: "Electronics" },
    { id: "6", name: "Mouse", stock: 3, price: 40, category: "Accessories" },
  ];

  const orders: Order[] = [
    { id: "1", type: "sale", amount: 1200 },
    { id: "2", type: "purchase", amount: 3400 },
    { id: "3", type: "sale", amount: 800 },
    { id: "4", type: "sale", amount: 500 },
  ];

  // ---------------- KPI ----------------
  const totalProducts = products.length;
  const lowStock = products.filter((p) => p.stock <= 5).length;
  const stockValue = products.reduce(
    (sum, p) => sum + p.stock * p.price,
    0
  );

  const sales = orders
    .filter((o) => o.type === "sale")
    .reduce((s, o) => s + o.amount, 0);

  const purchases = orders
    .filter((o) => o.type === "purchase")
    .reduce((s, o) => s + o.amount, 0);

  // ---------------- PIE DATA ----------------
  const categoryMap: Record<string, number> = {};
  products.forEach((p) => {
    categoryMap[p.category] =
      (categoryMap[p.category] || 0) + p.stock;
  });

  const pieData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  const COLORS = ["#6366F1", "#10B981", "#F59E0B"];

  // ---------------- BAR DATA ----------------
  const barData = [
    { name: "Sales", value: sales },
    { name: "Purchases", value: purchases },
  ];

  // ---------------- LINE DATA ----------------
  const lineData = [
    { day: "Mon", stock: 120 },
    { day: "Tue", stock: 110 },
    { day: "Wed", stock: 130 },
    { day: "Thu", stock: 90 },
    { day: "Fri", stock: 150 },
    { day: "Sat", stock: 140 },
  ];

  return (
    <div className="flex min-h-screen bg-[#F4F5F7]">
      <Sidebar />

      <main className="ml-64 flex-1 p-8 space-y-8">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-semibold">
            Inventory Operations Dashboard
          </h1>
          <p className="text-slate-500">
            Real-time warehouse analytics & stock intelligence
          </p>
        </div>

        {/* KPI */}
        <div className="grid grid-cols-5 gap-4">
          <KPI label="Products" value={totalProducts} />
          <KPI label="Stock Value" value={stockValue} />
          <KPI label="Low Stock" value={lowStock} />
          <KPI label="Sales" value={sales} />
          <KPI label="Purchases" value={purchases} />
        </div>

        {/* CHART GRID */}
        <div className="grid grid-cols-3 gap-6">

          {/* PIE CHART */}
          {/* PIE CHART */}
          <div className="bg-white p-4 rounded-xl border">
            <h2 className="font-semibold mb-4">
              Stock by Category
            </h2>

            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                >
                  {pieData.map((_, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                {/* 🔥 LEGEND ADDED */}
                <Legend
                  verticalAlign="bottom"
                  height={36}
                />

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* BAR CHART */}
          <div className="bg-white p-4 rounded-xl border">
            <h2 className="font-semibold mb-4">
              Sales vs Purchases
            </h2>

            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#6366F1" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* LINE CHART */}
          <div className="bg-white p-4 rounded-xl border">
            <h2 className="font-semibold mb-4">
              Stock Trend
            </h2>

            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="stock"
                  stroke="#10B981"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* STOCK TABLE */}
        <div className="bg-white p-4 border rounded-xl">
          <h2 className="font-semibold mb-4">
            Stock Health
          </h2>

          <div className="space-y-2">
            {products.map((p) => (
              <div
                key={p.id}
                className="flex justify-between border-b py-2"
              >
                <span>{p.name}</span>
                <span
                  className={`px-2 py-1 rounded text-xs ${p.stock <= 5
                    ? "bg-red-100 text-red-600"
                    : "bg-green-100 text-green-600"
                    }`}
                >
                  {p.stock}
                </span>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}

/* KPI */
function KPI({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="bg-white border rounded-xl p-4">
      <p className="text-xs text-slate-500">{label}</p>
      <h2 className="text-2xl font-semibold">{value}</h2>
    </div>
  );
}
