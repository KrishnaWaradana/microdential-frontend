import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateOrderStatus } from "@/services/actions/order.actions";
import { UpdateStatusRequest } from "@/types/order.types";

export const useUpdateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateStatusRequest }) =>
      updateOrderStatus(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["orders", variables.id] });
    },
  });
};
