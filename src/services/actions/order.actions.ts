import OrderInstance from "@/services/axios/order.instance";
import { Order, CreateOrderRequest, UpdateStatusRequest, AcceptOrderRequest, UpdateOrderRequest } from "@/types/order.types";

export const getOrderList = async (): Promise<Order[]> => {
  const response = await OrderInstance.get<Order[]>("/orders");
  return response.data;
};

export const getOrderById = async (id: number): Promise<Order> => {
  const response = await OrderInstance.get<Order>(`/orders/${id}`);
  return response.data;
};

export const createOrder = async (payload: CreateOrderRequest): Promise<Order> => {
  const response = await OrderInstance.post<Order>("/orders", payload);
  return response.data;
};

export const updateOrderStatus = async (
  id: number,
  payload: UpdateStatusRequest
): Promise<Order> => {
  const response = await OrderInstance.put<Order>(`/orders/${id}/status`, payload);
  return response.data;
};

export const updateOrder = async (
  id: number,
  payload: UpdateOrderRequest
): Promise<Order> => {
  const response = await OrderInstance.put<Order>(`/orders/${id}`, payload);
  return response.data;
};

export const deleteOrder = async (id: number): Promise<void> => {
  await OrderInstance.delete(`/orders/${id}`);
};

export const acceptOrder = async (
  id: number,
  payload: AcceptOrderRequest
): Promise<Order> => {
  const response = await OrderInstance.put<Order>(`/orders/${id}/accept`, payload);
  return response.data;
};
