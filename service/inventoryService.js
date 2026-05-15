import { api } from "@/lib/axios";

const url = "/api/items/";

export const inventoryService = {
  used: async (body) => {
    const response = await api.post(`${url}used`, body);
    return response.data;
  },

  getAll: async () => {
    const response = await api.get(`${url}used/all`);
    return response.data;
  },
};
