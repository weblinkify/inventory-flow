import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen fixed left-0 top-0 bg-slate-900 text-white flex flex-col">
      
      {/* LOGO */}
      <div className="p-6 text-xl font-bold border-b border-slate-700">
        InventoryFlow
      </div>

      {/* NAV */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <Link
          to="/"
          className="block px-4 py-2 rounded-lg hover:bg-slate-800"
        >
          Dashboard
        </Link>

        <Link
          to="/products"
          className="block px-4 py-2 rounded-lg hover:bg-slate-800"
        >
          Products
        </Link>
      </nav>

      {/* FOOTER */}
      <div className="p-4 border-t border-slate-700 text-xs text-slate-400">
        v1.0 Inventory SaaS
      </div>
    </aside>
  );
}
