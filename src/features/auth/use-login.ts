import { useMutation } from "@tanstack/react-query";
import { login } from "@/services/actions/auth.actions";
import { LoginRequest } from "@/types/user.types";
import { getRoleFromToken, getRedirectPathByRole } from "@/libs/options";
import { useRouter } from "next/navigation";

export const useLogin = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: LoginRequest) => login(payload),
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      const role = getRoleFromToken();
      const path = getRedirectPathByRole(role);
      router.push(path);
    },
  });
};
