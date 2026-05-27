import { api } from "@/lib/axios";

const url = "/api/notifications/dss_restock";

export const dssService = {
  getAll: async () => {
    const response = await api.get(`${url}`);
    return response.data;
  },
};
