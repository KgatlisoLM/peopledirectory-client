import { http } from "./http";

export async function login(email: string, password: string) {
  const response = await http.post<{ token: string; email: string }>(
    "/auth/login",
    {
      email,
      password,
    },
  );

  return response.data;
}
