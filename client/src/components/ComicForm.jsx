import { useState, useEffect } from "react";
import { createItem, updateItem } from "../api/bookshopApi";

export default function ComicForm({ comic, onSave }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    publishYear: "",
    series: "",
    volumeNumber: "",
    publisher: "",
    illustrator: "",
    colorType: "",
    targetAge: "",
    description: "",
    coverImage: "",
    location: "",
  });

  useEffect(() => {
    if (comic) setForm(comic);
  }, [comic]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const pickStr = (v) => {
      const t = (v ?? "").trim();
      return t.length ? t : undefined;
    };
    const pickNum = (v) => {
      if (v === "" || v === null || v === undefined) return undefined;
      const n = Number(v);
      return Number.isFinite(n) ? n : undefined;
    };
    const payload = {
      title: pickStr(form.title),
      author: pickStr(form.author),
      category: pickStr(form.category),
      publishedYear: pickNum(form.publishYear),
      series: pickStr(form.series),
      volumeNumber: pickNum(form.volumeNumber),
      publisher: pickStr(form.publisher),
      illustrator: pickStr(form.illustrator),
      colorType: pickStr(form.colorType),
      targetAge: pickStr(form.targetAge),
      description: pickStr(form.description),
      coverImage: pickStr(form.coverImage),
      location: pickStr(form.location),
    };
    const clean = Object.fromEntries(
      Object.entries(payload).filter(([, v]) => v !== undefined)
    );

    try {
      if (comic && comic.id) await updateItem("comics", comic.id, clean);
      else await createItem("comics", clean);
      onSave();
    } catch (error) {
      console.error(error);
      alert("Failed to save comic. Please check all required fields.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 p-4 border rounded-lg shadow">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.keys(form).map((field) => (
          <input
            key={field}
            type={
              ["publishYear", "volumeNumber"].includes(field)
                ? "number"
                : "text"
            }
            name={field}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={form[field]}
            onChange={handleChange}
            className="input input-bordered w-full"
          />
        ))}
      </div>
      <button type="submit" className="btn btn-primary mt-4">
        {comic ? "Update" : "Create"} Comic
      </button>
    </form>
  );
}
