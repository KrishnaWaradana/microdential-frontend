import UserInstance from "@/services/axios/user.instance";
import { User, UpdateUserRequest } from "@/types/user.types";

export const getUserList = async (): Promise<User[]> => {
  const response = await UserInstance.get<User[]>("/users");
  return response.data;
};

export const getUserById = async (id: number): Promise<User> => {
  const response = await UserInstance.get<User>(`/users/${id}`);
  return response.data;
};

export const updateUser = async (
  id: number,
  payload: UpdateUserRequest
): Promise<User> => {
  const response = await UserInstance.put<User>(`/users/${id}`, payload);
  return response.data;
};

export const deleteUser = async (id: number): Promise<void> => {
  await UserInstance.delete(`/users/${id}`);
};
