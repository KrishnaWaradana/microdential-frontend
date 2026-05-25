import { useMutation, useQueryClient } from "@tanstack/react-query";
import { register } from "@/services/actions/auth.actions";
import { RegisterRequest } from "@/types/user.types";

export const useCreateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: RegisterRequest) => register(payload),
    onSuccess: () => {
      // Invalidate the users list so the admin dashboard refreshes
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};
