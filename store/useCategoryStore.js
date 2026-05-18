import { create } from "zustand";
import { categoryService } from "@/service/categoryService";
import parsedError from "@/lib/parseZodError";

export const useCategoryStore = create((set) => ({
  category: [],
  categoryDetail: null,

  isFetching: false,
  fetchError: null,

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
    set({ isFetching: true, fetchError: null, categoryDetail: null });

    try {
      const response = await categoryService.getDetail(id);
      set({ isFetching: false, categoryDetail: response.data });
    } catch (error) {
      const message = parsedError(error.response?.err);
      set({ fetchError: message, isFetching: false });
    }
  },

  getAllCategory: async () => {
    try {
      const response = await categoryService.getAll();
      const activeCategory = response.data.filter((category) => category.isActive === true);
      set({ category: activeCategory, isFetching: false });
    } catch (error) {
      const message = parsedError(error.response?.err);
      set({ isFetching: false, fetchError: message });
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
