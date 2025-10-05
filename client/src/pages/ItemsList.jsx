import { useEffect, useState } from "react";
import { useItems } from "../context/ItemsContext";
import ItemFilters from "../components/ItemFilters";
import ItemTable from "../components/ItemTable";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { Link } from "react-router-dom";

export default function ItemsList() {
  const { items, loading, error, refresh, setActiveType } = useItems();
  const [filters, setFilters] = useState({ type: "ALL", status: "", q: "" });

  useEffect(() => {
    setActiveType(filters.type);
  }, [filters.type, setActiveType]);
  useEffect(() => {
    refresh({ status: filters.status || undefined, q: filters.q || undefined });
  }, [filters.status, filters.q, refresh]);

  const filtered = items.filter((it) => {
    if (filters.status && it.status !== filters.status) return false;
    if (filters.q) {
      const q = filters.q.toLowerCase();
      if (!`${it.title} ${it.author}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Items</h1>
        <Link to="/items/new" className="btn btn-primary btn-sm">
          Add Item
        </Link>
      </div>
      <ItemFilters filters={filters} onChange={setFilters} />
      {loading && <Loading />}
      <ErrorMessage error={error} />
      <ItemTable items={filtered} />
    </div>
  );
}
