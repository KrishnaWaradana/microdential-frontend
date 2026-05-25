import { useMutation, useQueryClient } from "@tanstack/react-query";
import { acceptOrder } from "@/services/actions/order.actions";
import { AcceptOrderRequest } from "@/types/order.types";

export const useAcceptOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: AcceptOrderRequest }) =>
      acceptOrder(id, payload),
    onSuccess: () => {
      // Invalidate the "orders" query so the list refreshes
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};
