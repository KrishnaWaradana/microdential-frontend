import { useMutation } from "@tanstack/react-query";
import { register } from "@/services/actions/auth.actions";
import { RegisterRequest } from "@/types/user.types";
import { useRouter } from "next/navigation";

export const useRegister = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: RegisterRequest) => register(payload),
    onSuccess: () => {
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    },
  });
};
