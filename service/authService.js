import axios from "axios";

export const authService = {
  login: async (uname, password) => {
    const response = await axios.post("/api/auth/login", { uname, password });
    return response.data;
  },
};
