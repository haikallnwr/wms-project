import { create } from "zustand";
import { supplierService } from "@/service/supplierService";
import parsedError from "@/lib/parseZodError";

export const useSupplierStore = create((set) => ({
  suppliers: [],
  supplierDetail: null,

  isFetching: false,
  fetchError: null,

  createSupplier: async (body) => {
    try {
      const response = await supplierService.create(body);
      const allSuppliers = await supplierService.getAll();
      set({ suppliers: allSuppliers.data });
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },

  updateSupplier: async (id, body) => {
    try {
      const response = await supplierService.update(id, body);
      const allSuppliers = await supplierService.getAll();
      set({ suppliers: allSuppliers.data });
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },

  getSupplierDetail: async (id) => {
    set({ isFetching: true, fetchError: null, supplierDetail: null });

    try {
      const response = await supplierService.getDetail(id);
      set({ isFetching: false, supplierDetail: response.data });
    } catch (error) {
      const message = parsedError(error.response?.err);
      set({ fetchError: message, isFetching: false });
    }
  },

  getAllSupplier: async () => {
    set({ isFetching: true, fetchError: null });

    try {
      const response = await supplierService.getAll();
      set({ suppliers: response.data, isFetching: false });
    } catch (error) {
      const message = parsedError(error.response?.err);
      set({ isFetching: false, fetchError: message });
    }
  },
}));
