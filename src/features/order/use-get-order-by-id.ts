import { useQuery } from "@tanstack/react-query";
import { getOrderById } from "@/services/actions/order.actions";

export const useGetOrderById = (id: number) => {
  return useQuery({
    queryKey: ["orders", id],
    queryFn: () => getOrderById(id),
    enabled: !!id,
  });
};
