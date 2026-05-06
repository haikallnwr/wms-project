import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export const api = axios.create({
  baseURL: process.env.NEXT_API_URL,
});

api.interceptors.request.use(async (config) => {
  const session = await getServerSession(authOptions);
  const token = session?.user?.accessToken;
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});
