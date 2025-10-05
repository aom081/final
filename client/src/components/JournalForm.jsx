import { useState, useEffect } from "react";
import { createItem, updateItem } from "../api/bookshopApi";

// Simple ISSN helpers: format XXXX-XXXX and basic checksum validation
const normalizeIssn = (raw) =>
  (raw || "").replace(/[^0-9Xx]/g, "").toUpperCase();
const formatIssn = (digits) => {
  if (digits.length <= 4) return digits;
  return digits.slice(0, 4) + "-" + digits.slice(4, 8);
};
const isValidIssn = (digits) => {
  if (!/^[0-9]{7}[0-9X]$/.test(digits)) return false;
  // ISSN checksum: 8 chars; sum = 8*d1 + 7*d2 + ... + 2*d7 + 1*check == 0 mod 11 (X=10)
  let sum = 0;
  for (let i = 0; i < 7; i++) sum += (8 - i) * Number(digits[i]);
  const checkChar = digits[7];
  const checkVal = checkChar === "X" ? 10 : Number(checkChar);
  sum += checkVal * 1;
  return sum % 11 === 0;
};

export default function JournalForm({ journal, onSave }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    publishYear: "",
    issn: "",
    publisher: "",
    volume: "",
    issue: "",
    publicationFrequency: "",
    description: "",
    coverImage: "",
    location: "",
  });

  useEffect(() => {
    if (journal) setForm(journal);
  }, [journal]);

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "issn") {
      const digits = normalizeIssn(value);
      const display = formatIssn(digits);
      setForm({ ...form, issn: display });
      if (digits.length === 8) {
        if (!isValidIssn(digits)) {
          setErrors((prev) => ({ ...prev, issn: "Invalid ISSN" }));
        } else if (errors.issn) {
          setErrors((prev) => {
            const c = { ...prev };
            delete c.issn;
            return c;
          });
        }
      } else if (errors.issn) {
        setErrors((prev) => {
          const c = { ...prev };
          delete c.issn;
          return c;
        });
      }
      return;
    }
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Build clean payload (omit dashes, omit empty, numeric cast)
    const pickStr = (v) => {
      const t = (v ?? "").trim();
      return t.length ? t : undefined;
    };
    const pickNum = (v) => {
      if (v === "" || v === null || v === undefined) return undefined;
      const n = Number(v);
      return Number.isFinite(n) ? n : undefined;
    };
    const issnDigits = normalizeIssn(form.issn);
    const finalIssn =
      issnDigits.length === 8 && isValidIssn(issnDigits)
        ? issnDigits
        : undefined;
    if (form.issn && !finalIssn && !errors.issn) {
      setErrors((prev) => ({ ...prev, issn: "Invalid ISSN" }));
      return; // block submit
    }
    const payload = {
      title: pickStr(form.title),
      author: pickStr(form.author),
      category: pickStr(form.category),
      publishedYear: pickNum(form.publishYear),
      issn: finalIssn,
      publisher: pickStr(form.publisher),
      volume: pickStr(form.volume),
      issue: pickStr(form.issue),
      publicationFrequency: pickStr(form.publicationFrequency),
      description: pickStr(form.description),
      coverImage: pickStr(form.coverImage),
      location: pickStr(form.location),
    };
    const clean = Object.fromEntries(
      Object.entries(payload).filter(([, v]) => v !== undefined)
    );

    try {
      if (journal && journal.id)
        await updateItem("journals", journal.id, clean);
      else await createItem("journals", clean);
      onSave();
    } catch (error) {
      console.error(error);
      alert("Failed to save journal. Please check all required fields.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 p-4 border rounded-lg shadow">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.keys(form).map((field) => {
          const isNumber = field === "publishYear";
          return (
            <div key={field} className="flex flex-col gap-1">
              <input
                type={isNumber ? "number" : "text"}
                name={field}
                placeholder={
                  field === "issn"
                    ? "1234-567X"
                    : field.charAt(0).toUpperCase() + field.slice(1)
                }
                value={form[field]}
                onChange={handleChange}
                className={`input input-bordered w-full ${
                  errors[field] ? "input-error" : ""
                }`}
                maxLength={field === "issn" ? 9 : undefined}
              />
              {errors[field] && (
                <span className="text-xs text-red-500">{errors[field]}</span>
              )}
            </div>
          );
        })}
      </div>
      <button type="submit" className="btn btn-primary mt-4">
        {journal ? "Update" : "Create"} Journal
      </button>
    </form>
  );
}
