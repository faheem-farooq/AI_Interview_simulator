import api from "./api";
import type { AuthResponse, LoginFormValues, RegisterFormValues } from "../types/auth";

export async function login(payload: LoginFormValues) {
  const response = await api.post<AuthResponse>("/login", {
    username: payload.identifier,
    password: payload.password,
  });

  return response.data;
}

export async function register(payload: Omit<RegisterFormValues, "confirmPassword">) {
  const response = await api.post<AuthResponse>("/register", payload);
  return response.data;
}
