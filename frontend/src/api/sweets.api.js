import api from "./axios";

export const getAllSweets = () =>
  api.get("/sweets");

export const addSweet = (data) =>
  api.post("/sweets", data);

export const deleteSweet = (id) =>
  api.delete(`/sweets/${id}`);

export const purchaseSweet = (id, quantity) =>
  api.post(`/sweets/${id}/purchase`, { quantity });

export const restockSweet = (id, quantity) =>
  api.post(`/sweets/${id}/restock`, { quantity });
