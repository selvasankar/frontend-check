import api from "./apiClient";

export const getInventory = async () => {
  const res = await api.get("/inventory");
  return res.data.data || res.data;
};

export const addStock = async (payload: { product_id: number; quantity: number }) => {
  const res = await api.post("/inventory", payload);
  return res.data;
};

export const updateStock = async (id: number, quantity: number) => {
  const res = await api.patch(`/inventory/${id}`, { quantity });
  return res.data;
};

export const deleteStock = async (id: number) => {
  const res = await api.delete(`/inventory/${id}`);
  return res.data;
};
