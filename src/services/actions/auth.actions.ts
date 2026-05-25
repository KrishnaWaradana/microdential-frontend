import UserInstance from "@/services/axios/user.instance";
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  User,
} from "@/types/user.types";

export const login = async (payload: LoginRequest): Promise<LoginResponse> => {
  const response = await UserInstance.post<LoginResponse>("/login", payload);
  return response.data;
};

export const register = async (payload: RegisterRequest): Promise<User> => {
  const response = await UserInstance.post<User>("/users", payload);
  return response.data;
};
