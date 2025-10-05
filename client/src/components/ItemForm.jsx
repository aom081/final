import { getFieldsForType, ITEM_TYPES } from "../context/itemsConstants";
import { useState, useEffect } from "react";
import { STATUS_OPTIONS } from "../context/itemsConstants";

export default function ItemForm({ initial = {}, onSubmit, submitting }) {
  const [type, setType] = useState(
    initial.type || initial.itemType || ITEM_TYPES.BOOK
  );
  const [data, setData] = useState(initial);

  useEffect(() => {
    setData((d) => ({ ...d, type }));
  }, [type]);

  const fields = getFieldsForType(type);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((d) => ({ ...d, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...data, type });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-3xl">
      <div className="flex gap-4">
        <div className="form-control w-48">
          <label className="label">
            <span className="label-text">Type</span>
          </label>
          <select
            className="select select-bordered"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            {Object.values(ITEM_TYPES).map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="form-control w-48">
          <label className="label">
            <span className="label-text">Status</span>
          </label>
          <select
            name="status"
            value={data.status || ""}
            onChange={handleChange}
            className="select select-bordered"
          >
            <option value="">--</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {fields.map((f) => {
          if (["status"].includes(f.name)) return null; // handled above
          if (f.type === "textarea") {
            return (
              <div key={f.name} className="form-control md:col-span-2">
                <label className="label">
                  <span className="label-text">{f.label}</span>
                </label>
                <textarea
                  className="textarea textarea-bordered"
                  name={f.name}
                  value={data[f.name] || ""}
                  onChange={handleChange}
                />
              </div>
            );
          }
          return (
            <div key={f.name} className="form-control">
              <label className="label">
                <span className="label-text">{f.label}</span>
              </label>
              <input
                className="input input-bordered"
                type={f.type}
                name={f.name}
                value={data[f.name] || ""}
                onChange={handleChange}
              />
            </div>
          );
        })}
      </div>
      <button disabled={submitting} className="btn btn-primary">
        {submitting ? "Saving..." : "Save"}
      </button>
    </form>
  );
}
