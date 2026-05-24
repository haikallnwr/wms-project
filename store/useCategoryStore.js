import { create } from "zustand";
import { categoryService } from "@/service/categoryService";
import parsedError from "@/lib/parseZodError";

export const useCategoryStore = create((set, get) => ({
  category: [],
  categoryDetail: null,

  isFetching: false,
  fetchError: null,

  createCategory: async (body) => {
    try {
      const response = await categoryService.create(body);
      await get().getAllCategory();
      if (response.data) {
        set({ categoryDetail: response.data });
      }
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },

  updateCategory: async (id, body) => {
    try {
      const response = await categoryService.update(id, body);
      await get().getAllCategory();
      if (get().categoryDetail?.id === id) {
        set({ categoryDetail: response.data });
      }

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
    set({ isFetching: true, fetchError: null });

    try {
      const response = await categoryService.getAll();
      const activeCategory = response.data.filter((category) => category.isActive === true);
      set({ category: activeCategory, isFetching: false });
    } catch (error) {
      const message = parsedError(error.response?.err);
      set({ isFetching: false, fetchError: message });
    }
  },

  deactiveCategory: async (id) => {
    try {
      const response = await categoryService.deactivate(id);
      await get().getAllCategory();
      if (get().categoryDetail?.id === id) {
        set({ categoryDetail: null });
      }

      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },
}));