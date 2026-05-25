import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteUser } from "@/services/actions/user.actions";

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteUser(id),
    onSuccess: () => {
      // Invalidate the users list so the admin dashboard refreshes after deletion
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};
