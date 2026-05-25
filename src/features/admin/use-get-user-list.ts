import { useQuery } from "@tanstack/react-query";
import { getUserList } from "@/services/actions/user.actions";

export const useGetUserList = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: getUserList,
  });
};
