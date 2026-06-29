import api from "./api";
import type {
  LoginFormValues,
  LoginResponse,
  RegisterFormValues,
  RegisterResponse,
} from "../types/auth";

export async function login(payload: LoginFormValues) {
  const response = await api.post<LoginResponse>("/login", {
    username: payload.identifier,
    password: payload.password,
  });

  return response.data;
}

export async function register(payload: Omit<RegisterFormValues, "confirmPassword">) {
  const response = await api.post<RegisterResponse>("/register", payload);
  return response.data;
}