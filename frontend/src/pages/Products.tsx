import { useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";

type Product = {
  id: string;
  name: string;
  sku: string;
  stock: number;
  price: number;
};

export default function Products() {
  // ---------------- MOCK DATA ----------------
  const initialProducts: Product[] = useMemo(
    () => [
      { id: "1", name: "Laptop Dell XPS", sku: "LAP-001", stock: 12, price: 1200 },
      { id: "2", name: "iPhone 14", sku: "PHN-002", stock: 5, price: 999 },
      { id: "3", name: "Keyboard Mechanical", sku: "ACC-003", stock: 30, price: 80 },
      { id: "4", name: "Monitor 27 inch", sku: "MON-004", stock: 8, price: 300 },
    ],
    []
  );

  const [products, setProducts] = useState<Product[]>(initialProducts);

  // ---------------- FORM STATE ----------------
  const [form, setForm] = useState({
    name: "",
    sku: "",
    stock: "",
    price: "",
  });

  const [errors, setErrors] = useState<any>({});

  // ---------------- VALIDATION ----------------
  const validate = () => {
    const newErrors: any = {};

    if (!form.name.trim()) newErrors.name = "Product name required";
    if (!form.sku.trim()) newErrors.sku = "SKU required";

    if (!form.stock || Number(form.stock) < 0)
      newErrors.stock = "Valid stock required";

    if (!form.price || Number(form.price) <= 0)
      newErrors.price = "Valid price required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ---------------- ADD PRODUCT ----------------
  const addProduct = () => {
    if (!validate()) return;

    const newProduct: Product = {
      id: Date.now().toString(),
      name: form.name,
      sku: form.sku,
      stock: Number(form.stock),
      price: Number(form.price),
    };

    setProducts((prev) => [newProduct, ...prev]);

    setForm({ name: "", sku: "", stock: "", price: "" });
    setErrors({});
  };

  // ---------------- DELETE PRODUCT ----------------
  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // ---------------- QUICK STOCK UPDATE ----------------
  const updateStock = (id: string, value: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, stock: value } : p
      )
    );
  };

  // ---------------- KPI ----------------
  const totalProducts = products.length;
  const lowStock = products.filter((p) => p.stock <= 5).length;
  const stockValue = products.reduce(
    (sum, p) => sum + p.price * p.stock,
    0
  );

  return (
    <div className="flex min-h-screen bg-[#F4F5F7]">
      <Sidebar />

      <main className="ml-64 flex-1 p-8 space-y-8">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-semibold">Product Catalog</h1>
          <p className="text-slate-500 mt-2">
            Manage inventory with validation & controls
          </p>
        </div>

        {/* KPI */}
        <div className="grid grid-cols-3 gap-6">
          <Kpi title="Products" value={totalProducts} />
          <Kpi title="Low Stock" value={lowStock} />
          <Kpi title="Stock Value €" value={stockValue} />
        </div>

        {/* ADD PRODUCT FORM */}
        <div className="bg-white border rounded-2xl p-6 space-y-4">

          <h2 className="font-semibold">Add Product</h2>

          <div className="grid grid-cols-4 gap-4">

            {/* NAME */}
            <div>
              <input
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Product name"
                className="p-3 border rounded-xl w-full"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.name}
                </p>
              )}
            </div>

            {/* SKU */}
            <div>
              <input
                value={form.sku}
                onChange={(e) =>
                  setForm({ ...form, sku: e.target.value })
                }
                placeholder="SKU"
                className="p-3 border rounded-xl w-full"
              />
              {errors.sku && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.sku}
                </p>
              )}
            </div>

            {/* STOCK */}
            <div>
              <input
                type="number"
                value={form.stock}
                onChange={(e) =>
                  setForm({ ...form, stock: e.target.value })
                }
                placeholder="Stock"
                className="p-3 border rounded-xl w-full"
              />
              {errors.stock && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.stock}
                </p>
              )}
            </div>

            {/* PRICE */}
            <div>
              <input
                type="number"
                value={form.price}
                onChange={(e) =>
                  setForm({ ...form, price: e.target.value })
                }
                placeholder="Price"
                className="p-3 border rounded-xl w-full"
              />
              {errors.price && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.price}
                </p>
              )}
            </div>
          </div>

          <button
            onClick={addProduct}
            className="bg-slate-900 text-white px-6 py-3 rounded-xl"
          >
            + Add Product
          </button>
        </div>

        {/* PRODUCT TABLE */}
        <div className="bg-white border rounded-2xl p-6">
          <h2 className="font-semibold mb-4">Inventory</h2>

          <table className="w-full text-sm">
            <thead className="text-left text-slate-500 border-b">
              <tr>
                <th>Name</th>
                <th>SKU</th>
                <th>Stock</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b">
                  <td className="py-3">{p.name}</td>
                  <td>{p.sku}</td>

                  {/* STOCK EDIT */}
                  <td>
                    <input
                      type="number"
                      value={p.stock}
                      onChange={(e) =>
                        updateStock(
                          p.id,
                          Number(e.target.value)
                        )
                      }
                      className="w-20 p-1 border rounded"
                    />
                  </td>

                  <td>€{p.price}</td>

                  {/* DELETE */}
                  <td>
                    <button
                      onClick={() => deleteProduct(p.id)}
                      className="text-red-600 text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

/* ---------------- KPI ---------------- */
function Kpi({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="bg-white border rounded-2xl p-5">
      <p className="text-xs text-slate-500">{title}</p>
      <h2 className="text-3xl font-semibold mt-2">{value}</h2>
    </div>
  );
}
