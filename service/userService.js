import { api } from "@/lib/axios";

const url = "/api/users/";

export const userService = {
  register: async (body) => {
    const response = await api.post(`${url}register`, body);
    return response.data;
  },

  //need endpoint get by id
  getDetail: async (id) => {
    const response = await api.get(`${url}detail/${id}`);
    return response.data;
  },

  getAll: async () => {
    const response = await api.get(`${url}get`);
    return response.data;
  },

  update: async (id, body) => {
    const response = await api.put(`${url}update/${id}`, body);
    return response.data;
  },
};
