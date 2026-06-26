export default function KpiCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
      <p className="text-xs text-slate-500">{title}</p>
      <h2 className="text-3xl font-semibold mt-2 text-slate-900">
        {value}
      </h2>
    </div>
  );
}