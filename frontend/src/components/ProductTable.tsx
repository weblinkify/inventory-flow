type Product = {
  id: string;
  name: string;
  sku: string;
  stock: number;
  price: number;
};

export default function ProductTable({ data }: { data: Product[] }) {
  return (
    <div className="bg-white border rounded-2xl p-6">
      <h2 className="font-semibold mb-4">Products</h2>

      <table className="w-full text-sm">
        <thead className="text-left text-slate-500 border-b">
          <tr>
            <th className="py-2">Name</th>
            <th>SKU</th>
            <th>Stock</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {data.map((p) => (
            <tr key={p.id} className="border-b last:border-0">
              <td className="py-3">{p.name}</td>
              <td>{p.sku}</td>
              <td>
                <span
                  className={`px-2 py-1 rounded-full text-xs ${
                    p.stock < 10
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  {p.stock}
                </span>
              </td>
              <td>€{p.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
