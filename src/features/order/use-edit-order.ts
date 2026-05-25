import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateOrder } from "@/services/actions/order.actions";
import { UpdateOrderRequest } from "@/types/order.types";

export const useEditOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateOrderRequest }) =>
      updateOrder(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["orders", variables.id] });
    },
  });
};
