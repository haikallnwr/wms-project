import { create } from "zustand";
import { purchaseOrderService } from "@/service/purchaseOrderService";
import parsedError from "@/lib/parseZodError";

export const usePurchaseOrderStore = create((set, get) => ({
  purchaseOrders: [],
  activePurchaseOrders: [],
  purchaseOrderDetail: null,
  pagination: null,

  isFetching: false,
  fetchError: null,

  createPurchaseOrder: async (body) => {
    try {
      const response = await purchaseOrderService.create(body);
      await get().getAllPurchaseOrder();
      return { success: true, data: response.data, message: response.metadata.msg };
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      return { success: false, error: message };
    }
  },

  markAsClosed: async (id) => {
    try {
      const response = await purchaseOrderService.markAsClosed(id);
      await get().getAllPurchaseOrder();
      return { success: true, data: response.data, message: response.metadata.msg };
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      return { success: false, error: message };
    }
  },

  markAsProcessed: async (id) => {
    try {
      const response = await purchaseOrderService.markAsProcessed(id);
      await get().getAllPurchaseOrder();
      return { success: true, data: response.data, message: response.metadata.msg };
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      return { success: false, error: message };
    }
  },

  getPurchaseOrderDetail: async (id) => {
    set({ isFetching: true, fetchError: null, purchaseOrderDetail: null });

    try {
      const response = await purchaseOrderService.getDetail(id);
      set({ isFetching: false, purchaseOrderDetail: response.data });
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      set({ fetchError: message, isFetching: false });
    }
  },

  getAllPurchaseOrder: async ({ page = 1, perPage = 10, search = "" } = {}) => {
    set({ isFetching: true, fetchError: null });
    try {
      const response = await purchaseOrderService.getAll({ page, perPage, search });
      set({ purchaseOrders: response.data, pagination: response.pagination, isFetching: false });
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      set({ isFetching: false, fetchError: message });
    }
  },

  getAllActivePurchaseOrder: async () => {
    set({ isFetching: true, fetchError: null });
    try {
      const response = await purchaseOrderService.getActive();
      set({ activePurchaseOrders: response.data, isFetching: false });
    } catch (error) {
      const message = parsedError(error.response?.data?.err);
      set({ isFetching: false, fetchError: message });
    }
  },
}));
