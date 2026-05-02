import { cookies } from "next/headers";

export async function POST(request) {
  const { uname, password } = await request.json();
  const apiUrl = process.env.NEXT_API_URL;

  const loginRes = await fetch(`${apiUrl}/api/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ uname, password }),
  });

  const loginData = await loginRes.json();

  if (!loginRes.ok) {
    return Response.json({ err: loginData.err || "Login failed" }, { status: loginRes.status });
  }

  const token = loginData.data;

  const cookieStore = await cookies();
  cookieStore.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
  });

  const meRes = await fetch(`${apiUrl}/api/users/me`, {
    headers: { Authorization: token },
  });

  const meData = await meRes.json();
  const user = {
    full_name: meData.data.full_name,
    role: meData.data.role,
  };

  if (!meRes.ok) {
    return Response.json({ err: meData.err || "Failed to get user data" }, { status: meRes.status });
  }

  return Response.json({ data: user });
}
