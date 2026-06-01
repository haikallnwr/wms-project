import { api } from "@/lib/axios";
import parsedError from "@/lib/parseZodError";

export const dashboardService = {
  getItemSummary: async () => {
    try {
      const response = await api.get("/api/dashboard/item-summary");
      return response.data;
    } catch (error) {
      throw parsedError(error.response?.data?.err);
    }
  },

  getUsedItemTrend: async (reason) => {
    try {
      const params = {};
      if (reason && reason !== "ALL") {
        params.reason = reason;
      }
      const response = await api.get("/api/dashboard/used-item-trend", { params });
      return response.data;
    } catch (error) {
      throw parsedError(error.response?.data?.err);
    }
  },

  getPOTrend: async () => {
    try {
      const response = await api.get("/api/dashboard/po-trend");
      return response.data;
    } catch (error) {
      throw parsedError(error.response?.data?.err);
    }
  },

  getUsedItemReasonSummary: async () => {
    try {
      const response = await api.get("/api/dashboard/used-item-reason");
      return response.data;
    } catch (error) {
      throw parsedError(error.response?.data?.err);
    }
  },

  getOverallSummary: async () => {
    try {
      const response = await api.get("/api/dashboard/overall-summary");
      return response.data;
    } catch (error) {
      throw parsedError(error.response?.data?.err);
    }
  },

  getRecentActivity: async () => {
    try {
      const response = await api.get("/api/dashboard/recent-activity");
      return response.data;
    } catch (error) {
      throw parsedError(error.response?.data?.err);
    }
  },

  getItemInOutQuantity: async () => {
    try {
      const response = await api.get("/api/dashboard/item-in-out-quantity");
      return response.data;
    } catch (error) {
      throw parsedError(error.response?.data?.err);
    }
  },

  getPOStatusSummary: async () => {
    try {
      const response = await api.get("/api/dashboard/po-status-summary");
      return response.data;
    } catch (error) {
      throw parsedError(error.response?.data?.err);
    }
  },
};
