// Shared ISBN utility functions
export const normalizeIsbn = (raw) =>
  (raw || "").replace(/[^0-9Xx]/g, "").toUpperCase();

export const isValidIsbn10 = (s) => {
  if (!/^[0-9]{9}[0-9X]$/.test(s)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += (i + 1) * Number(s[i]);
  sum += 10 * (s[9] === "X" ? 10 : Number(s[9]));
  return sum % 11 === 0;
};

export const isValidIsbn13 = (s) => {
  if (!/^[0-9]{13}$/.test(s)) return false;
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    const d = Number(s[i]);
    sum += i % 2 === 0 ? d : d * 3;
  }
  const check = (10 - (sum % 10)) % 10;
  return check === Number(s[12]);
};

export const validateIsbn = (raw) => {
  const n = normalizeIsbn(raw);
  if (!n) return { normalized: undefined, valid: true }; // optional field
  if (n.length === 10 && isValidIsbn10(n))
    return { normalized: n, valid: true };
  if (n.length === 13 && isValidIsbn13(n))
    return { normalized: n, valid: true };
  return { normalized: n, valid: false };
};

export const formatIsbn13ForDisplay = (digits) => {
  const d = digits;
  if (d.length <= 3) return d;
  if (d.length <= 4) return d.slice(0, 3) + "-" + d.slice(3);
  if (d.length <= 8) return d.slice(0, 3) + "-" + d[3] + "-" + d.slice(4);
  if (d.length <= 12)
    return d.slice(0, 3) + "-" + d[3] + "-" + d.slice(4, 8) + "-" + d.slice(8);
  return (
    d.slice(0, 3) +
    "-" +
    d[3] +
    "-" +
    d.slice(4, 8) +
    "-" +
    d.slice(8, 12) +
    "-" +
    d.slice(12, 13)
  );
};
