import client from "./client";

interface LoginResponse {
  token: string;
  username: string;
}

interface AdminInfo {
  id: number;
  username: string;
  createdAt: string;
}

export async function login(username: string, password: string): Promise<LoginResponse> {
  const { data } = await client.post<LoginResponse>("/api/auth/login", {
    username,
    password,
  });
  return data;
}

export async function getMe(): Promise<AdminInfo> {
  const { data } = await client.get<AdminInfo>("/api/auth/me");
  return data;
}
