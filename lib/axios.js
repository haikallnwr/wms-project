import axios from "axios";
import { cookies } from "next/headers";

export const api = axios.create({
  baseURL: process.env.NEXT_API_URL,
});

api.interceptors.request.use(async (config) => {
    const token = (await cookies()).get
})
