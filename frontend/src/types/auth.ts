export interface AuthUser {
  id: number;
  username: string;
  email: string;
}

export interface LoginFormValues {
  identifier: string;
  password: string;
}

export interface RegisterFormValues {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: AuthUser;
}
