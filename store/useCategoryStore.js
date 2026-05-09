import { create } from "zustand";
import { categoryService } from "@/service/categoryService";
import parsedError from "@/lib/parseZodError";

export const useCategoryStore = create((set) => ({
  category: [],
  categoryDetail: null,

  createCategory: async (body) => {
    try {
      const response = await categoryService.create(body);
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },

  updateCategory: async (id, body) => {
    try {
      const response = await categoryService.update(id, body);
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },

  getCategoryDetail: async (id) => {
    try {
      const response = await categoryService.getDetail(id);
      set({ categoryDetail: response.data });
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },

  getAllCategory: async () => {
    try {
      const response = await categoryService.getAll();
      set({ category: response.data });
      return { success: true };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },

  deactiveCategory: async () => {
    try {
      const response = await categoryService.deactivate();
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },
}));
