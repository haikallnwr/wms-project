import { api } from "@/lib/axios";

const url = "/api/purchase_orders/";

export const purchaseOrderService = {
  create: async (body) => {
    const response = await api.post(`${url}create`, body);
    return response.data;
  },

  getDetail: async (id) => {
    const response = await api.get(`${url}find/${id}`);
    return response.data;
  },

  getAll: async ({ page = 1, perPage = 10, search = "" } = {}) => {
    const params = new URLSearchParams({
      page: String(page),
      perPage: String(perPage),
      ...(search && { search }),
    });
    const response = await api.get(`${url}get?${params}`);
    return response.data;
  },

  getActive: async () => {
    const response = await api.get(`${url}mark/po`);
    return response.data;
  },

  getPendingPO: async () => {
    const response = await api.get(`${url}pending-po`)
    return response.data;
  },

  markAsClosed: async (id) => {
    const response = await api.put(`${url}mark/closed/${id}`);
    return response.data;
  },

  markAsProcessed: async (id) => {
    const response = await api.put(`${url}mark/processed/${id}`);
    return response.data;
  },
};
