import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createOrder } from "@/services/actions/order.actions";
import { CreateOrderRequest } from "@/types/order.types";

export const useCreateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateOrderRequest) => createOrder(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};
