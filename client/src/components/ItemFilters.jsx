import { ITEM_TYPES, STATUS_OPTIONS } from "../context/itemsConstants";

export default function ItemFilters({ filters, onChange }) {
  const handle = (e) =>
    onChange({ ...filters, [e.target.name]: e.target.value });
  return (
    <div className="flex flex-wrap gap-2 items-end mb-4">
      <div className="form-control w-40">
        <label className="label">
          <span className="label-text">Type</span>
        </label>
        <select
          name="type"
          value={filters.type}
          onChange={handle}
          className="select select-bordered select-sm"
        >
          <option value="ALL">All</option>
          {Object.entries(ITEM_TYPES).map(([k, v]) => (
            <option key={k} value={v}>
              {v}
            </option>
          ))}
        </select>
      </div>
      <div className="form-control w-40">
        <label className="label">
          <span className="label-text">Status</span>
        </label>
        <select
          name="status"
          value={filters.status}
          onChange={handle}
          className="select select-bordered select-sm"
        >
          <option value="">All</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="form-control">
        <label className="label">
          <span className="label-text">Search</span>
        </label>
        <input
          name="q"
          value={filters.q}
          onChange={handle}
          placeholder="Title or author"
          className="input input-bordered input-sm"
        />
      </div>
    </div>
  );
}
