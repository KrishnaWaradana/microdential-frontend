export interface Order {
  id: number;
  customerId: number;
  driverId?: number;
  pickup: string;
  destination: string;
  status: "CREATED" | "PROCESS" | "COMPLETED";
  createdAt: string;
}

export interface CreateOrderRequest {
  customerId: number;
  pickup: string;
  destination: string;
}

export interface UpdateStatusRequest {
  status: "CREATED" | "PROCESS" | "COMPLETED";
}

export interface UpdateOrderRequest {
  pickup: string;
  destination: string;
}

export interface AcceptOrderRequest {
  driverId: number;
}
