import axios from "axios";

const API_URL = "https://bookshop-api-er7t.onrender.com/api";

// ดึงรายการ items ตาม type: 'books', 'journals', 'comics'
export const getItems = async (type) => {
  const response = await axios.get(`${API_URL}/${type}`);
  // สำหรับ API Platform: items อยู่ใน hydra:member
  return response.data["hydra:member"] || [];
};

// ดึง item ตาม id
export const getItemById = async (type, id) => {
  const response = await axios.get(`${API_URL}/${type}/${id}`);
  return response.data;
};

// สร้าง item ใหม่
export const createItem = async (type, itemData) => {
  const response = await axios.post(`${API_URL}/${type}`, itemData, {
    headers: { "Content-Type": "application/json" },
  });
  return response.data;
};

// แก้ไข item
export const updateItem = async (type, id, itemData) => {
  const response = await axios.put(`${API_URL}/${type}/${id}`, itemData, {
    headers: { "Content-Type": "application/json" },
  });
  return response.data;
};

// ลบ item
export const deleteItem = async (type, id) => {
  const response = await axios.delete(`${API_URL}/${type}/${id}`);
  return response.data;
};
