import axios from "axios";
import { getSession } from "next-auth/react";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

api.interceptors.request.use(async (config) => {
  const session = await getSession(authOptions);
  const token = session?.user?.accessToken;
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});
