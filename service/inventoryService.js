import { api } from "@/lib/axios";

const url = "/api/items/";

export const inventoryService = {
  used: async (body) => {
    const response = await api.post(`${url}used`, body);
    return response.data;
  },

  getAll: async (params = {}) => {
    const { page = 1, search = "" } = params;
    const response = await api.get(`${url}used/all?page=${page}&search=${search}`);
    return response.data;
  },
};
