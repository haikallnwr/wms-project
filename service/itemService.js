import { api } from "@/lib/axios";

const url = "/api/items/";

export const itemService = {
  create: async (body) => {
    const response = await api.post(`${url}create`, body);
    return response.data;
  },

  getDetail: async (id) => {
    const response = await api.get(`${url}find/${id}`);
    return response.data;
  },

  getAll: async ({ page = 1, perPage = 10, search = "", status = "" } = {}) => {
    const params = new URLSearchParams({
      page: String(page),
      perPage: String(perPage),
      ...(search && { search }),
      ...(status && {status}),
    });
    const response = await api.get(`${url}get?${params}`);
    return response.data;
  },

  getByWarehouse: async (id) => {
    const response = await api.get(`${url}warehouse/${id}`);
    return response.data;
  },

  deactivate: async (id) => {
    const response = await api.delete(`${url}deactive/${id}`);
    return response.data;
  },

  update: async (id, body) => {
    const response = await api.put(`${url}update/${id}`, body);
    return response.data;
  },
};
