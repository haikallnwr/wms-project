import { api } from "@/lib/axios";

const url = "/api/management/warehouse/";

export const warehouseService = {
  create: async (body) => {
    const response = await api.post(`${url}create`, body);
    return response.data;
  },
  getDetail: async (id) => {
    const response = await api.get(`${url}detail/${id}`);
    return response.data;
  },

  getAll: async () => {
    const response = await api.get(`${url}get`);
    return response.data;
  },

  update: async (id, body) => {
    const response = await api.put(`${url}update/${id}`, body);
    return response.data;
  },
};
