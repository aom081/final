import { useState, useEffect } from "react";
import { createItem, updateItem } from "../api/bookshopApi";
import {
  normalizeIsbn,
  isValidIsbn10,
  isValidIsbn13,
  formatIsbn13ForDisplay,
} from "./isbnUtils";

export default function BookForm({ book, onSave }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    publishYear: "", // local field name; will map to publishedYear
    isbn: "",
    publisher: "",
    edition: "",
    pageCount: "",
    language: "",
    genre: "",
    description: "",
    coverImage: "",
    location: "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);

  useEffect(() => {
    if (book) setForm(book);
  }, [book]);

  // formatIsbn13ForDisplay now imported

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "isbn") {
      // Keep raw digits (and X) separate; display formatted if looks like ISBN13
      const digits = value.replace(/[^0-9Xx]/g, "").toUpperCase();
      let display = value; // user typed value
      if (digits.length >= 5) {
        display = formatIsbn13ForDisplay(digits);
      }
      setForm({ ...form, isbn: display });
      return;
    }
    setForm({ ...form, [name]: value });
  };

  const buildPayload = () => {
    // --- ISBN helpers & validation via shared utils ---
    const rawIsbn = form.isbn;
    const normalizedIsbn = normalizeIsbn(rawIsbn);
    let finalIsbn = undefined;
    if (normalizedIsbn.length === 10 && isValidIsbn10(normalizedIsbn)) {
      finalIsbn = normalizedIsbn;
    } else if (normalizedIsbn.length === 13 && isValidIsbn13(normalizedIsbn)) {
      finalIsbn = normalizedIsbn;
    } else if (normalizedIsbn) {
      // mark error; keep any previous errors
      if (!errors.isbn) {
        setErrors((prev) => ({ ...prev, isbn: "Invalid ISBN" }));
      }
    } else if (errors.isbn) {
      // clear isbn error if user cleared field entirely
      setErrors((prev) => {
        const clone = { ...prev };
        delete clone.isbn;
        return clone;
      });
    }

    const pickStr = (v) => {
      const t = (v ?? "").trim();
      return t.length ? t : undefined;
    };
    const pickNum = (v) => {
      if (v === null || v === undefined || v === "") return undefined;
      const n = Number(v);
      return Number.isFinite(n) ? n : undefined;
    };
    const payload = {
      title: pickStr(form.title),
      author: pickStr(form.author),
      category: pickStr(form.category),
      publishedYear: pickNum(form.publishYear), // mapped key
      isbn: finalIsbn, // normalized or omitted if invalid
      publisher: pickStr(form.publisher),
      edition: pickStr(form.edition),
      pageCount: pickNum(form.pageCount),
      language: pickStr(form.language),
      genre: pickStr(form.genre),
      description: pickStr(form.description),
      coverImage: pickStr(form.coverImage),
      location: pickStr(form.location),
    };
    return Object.fromEntries(
      Object.entries(payload).filter(([, v]) => v !== undefined)
    );
  };

  const validate = (payload) => {
    const errs = {};
    if (!payload.title) errs.title = "Title is required";
    if (!payload.author) errs.author = "Author is required";
    if (
      payload.publishedYear &&
      (payload.publishedYear < 0 ||
        payload.publishedYear > new Date().getFullYear() + 1)
    ) {
      errs.publishedYear = "Year is out of range";
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(null);
    const payload = buildPayload();
    const v = validate(payload);
    setErrors(v);
    if (Object.keys(v).length) return; // block submit
    try {
      if (book && book.id) await updateItem("books", book.id, payload);
      else await createItem("books", payload);
      onSave();
    } catch (error) {
      const resp = error?.response?.data;
      console.group("[BOOK CREATE ERROR]");
      console.error("Status:", error?.response?.status);
      console.error("Response data:", resp);
      console.error("Payload sent:", payload);
      console.groupEnd();
      // Attempt to map server validation structure
      if (resp?.violations) {
        const apiErrs = {};
        resp.violations.forEach((vio) => {
          if (vio.propertyPath) apiErrs[vio.propertyPath] = vio.message;
        });
        setErrors(apiErrs);
      } else if (resp?.errors) {
        const apiErrs = {};
        resp.errors.forEach((er) => {
          if (er.field) apiErrs[er.field] = er.message || "Invalid";
        });
        setErrors(apiErrs);
      } else {
        setServerError(resp?.message || resp?.detail || "Validation error");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 p-4 border rounded-lg shadow">
      {serverError && (
        <div className="alert alert-error mb-4 text-sm">{serverError}</div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.keys(form).map((field) => {
          const isNumber = ["publishYear", "pageCount"].includes(field);
          const errKey = field === "publishYear" ? "publishedYear" : field; // mapping for validation
          return (
            <div key={field} className="flex flex-col gap-1">
              <input
                type={isNumber ? "number" : "text"}
                name={field}
                placeholder={
                  field === "isbn"
                    ? "978-0-7432-7356-5"
                    : field.charAt(0).toUpperCase() + field.slice(1)
                }
                value={form[field]}
                onChange={handleChange}
                className={`input input-bordered w-full ${
                  errors[errKey] ? "input-error" : ""
                }`}
                maxLength={field === "isbn" ? 17 : undefined}
                inputMode={field === "isbn" ? "numeric" : undefined}
                autoComplete={field === "isbn" ? "off" : undefined}
              />
              {errors[errKey] && (
                <span className="text-xs text-red-500">{errors[errKey]}</span>
              )}
            </div>
          );
        })}
      </div>
      <button type="submit" className="btn btn-primary mt-4">
        {book ? "Update" : "Create"} Book
      </button>
    </form>
  );
}
