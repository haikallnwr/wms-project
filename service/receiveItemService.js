import { api } from "@/lib/axios";

const url = "/api/receive_items/";

export const receiveItemService = {
  create: async (body) => {
    const response = await api.post(`${url}create`, body);
    return response.data;
  },

  getDetail: async (id) => {
    const response = await api.get(`${url}find/${id}`);
    return response.data;
  },

  getAll: async (params = {}) => {
    const { page = 1, search = "" } = params;
    const response = await api.get(`${url}get?page=${page}&search=${search}`);
    return response.data;
  },
};
