import { useItems } from "../context/ItemsContext";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function Dashboard() {
  const { items, loading, error } = useItems();
  const total = items.length;
  const byStatus = items.reduce((acc, i) => {
    acc[i.status] = (acc[i.status] || 0) + 1;
    return acc;
  }, {});
  const byType = items.reduce((acc, i) => {
    const t = i.type || i.itemType;
    acc[t] = (acc[t] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      {loading && <Loading />}
      <ErrorMessage error={error} />
      <div className="stats shadow">
        <div className="stat">
          <div className="stat-title">Total Items</div>
          <div className="stat-value">{total}</div>
        </div>
        {Object.entries(byType).map(([t, c]) => (
          <div key={t} className="stat">
            <div className="stat-title">{t}</div>
            <div className="stat-value text-lg">{c}</div>
          </div>
        ))}
      </div>
      <div>
        <h2 className="font-semibold mb-2">Status Breakdown</h2>
        <div className="flex gap-2 flex-wrap">
          {Object.entries(byStatus).map(([s, c]) => (
            <div key={s} className="badge badge-outline">
              {s}: {c}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
