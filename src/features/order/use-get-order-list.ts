import { useQuery } from "@tanstack/react-query";
import { getOrderList } from "@/services/actions/order.actions";

export const useGetOrderList = () => {
  return useQuery({
    queryKey: ["orders"],
    queryFn: getOrderList,
  });
};
