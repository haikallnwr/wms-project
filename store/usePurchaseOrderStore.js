import { create } from "zustand";
import { purchaseOrderService } from "@/service/purchaseOrderService";
import parsedError from "@/lib/parseZodError";

export const usePurchaseOrderStore = create((set) => ({
  purchaseOrders: [],
  purchaseOrderDetail: null,

  isFetching: false,
  fetchError: null,

  createPurchaseOrder: async (body) => {
    try {
      const response = await purchaseOrderService.create(body);
      const allPurchaseOrder = await purchaseOrderService.getAll();
      set({ purchaseOrders: allPurchaseOrder.data });
      return { success: true, data: response.data, message: response.metadata.msg };
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      return { success: false, error: message };
    }
  },

  markAsClosed: async (id) => {
    try {
      const response = await purchaseOrderService.markAsClosed(id);
      const allPurchaseOrder = await purchaseOrderService.getAll();
      set({ purchaseOrders: allPurchaseOrder.data });
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      return { success: false, error: message };
    }
  },

  markAsProcessed: async (id) => {
    try {
      const response = await purchaseOrderService.markAsProcessed(id);
      const allPurchaseOrder = await purchaseOrderService.getAll();
      set({ purchaseOrders: allPurchaseOrder.data });
      return { success: true, data: response.data };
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

  getAllPurchaseOrder: async () => {
    set({ isFetching: true, fetchError: null });
    try {
      const response = await purchaseOrderService.getAll();
      set({ purchaseOrders: response.data, isFetching: false });
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      set({ isFetching: false, fetchError: message });
    }
  },
}));
