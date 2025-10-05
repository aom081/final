import api from "./api";

// Generic CRUD for items. The API (per docs) likely distinguishes by type path segments.
// We'll centralize endpoints and allow filtering via query params.

const buildQuery = (params = {}) => {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") search.append(k, v);
  });
  const s = search.toString();
  return s ? `?${s}` : "";
};

export const listItems = (params) =>
  api.get(`/items${buildQuery(params)}`).then((r) => r.data);
export const getItem = (id) => api.get(`/items/${id}`).then((r) => r.data);
export const createItem = (data) =>
  api.post("/items", data).then((r) => r.data);
export const updateItem = (id, data) =>
  api.put(`/items/${id}`, data).then((r) => r.data);
export const deleteItem = (id) =>
  api.delete(`/items/${id}`).then((r) => r.data);

// Type specific helpers (book, journal, comic) if API exposes dedicated endpoints
export const listBooks = (params) =>
  api.get(`/books${buildQuery(params)}`).then((r) => r.data);
export const listJournals = (params) =>
  api.get(`/journals${buildQuery(params)}`).then((r) => r.data);
export const listComics = (params) =>
  api.get(`/comics${buildQuery(params)}`).then((r) => r.data);

export const itemsService = {
  list: listItems,
  get: getItem,
  create: createItem,
  update: updateItem,
  remove: deleteItem,
  listBooks,
  listJournals,
  listComics,
};

export default itemsService;
