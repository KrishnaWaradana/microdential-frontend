export type UserRole = "ADMIN" | "CUSTOMER" | "DRIVER";

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  createdAt: string;
}

// --- Auth ---
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
}

// --- User Management ---
export interface UpdateUserRequest {
  name?: string;
  phone?: string;
  password?: string;
}
