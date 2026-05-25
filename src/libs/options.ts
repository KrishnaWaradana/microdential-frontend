import { jwtDecode } from "jwt-decode";
import { UserRole } from "@/types/user.types";

interface JwtPayload {
  sub: string;       // email
  userId?: number;   // user ID
  groups: string[];  // role array e.g. ["ADMIN"]
  exp: number;
}

/**
 * Decode the JWT stored in localStorage and return the role.
 * Returns null if no token or token is invalid.
 */
export const getRoleFromToken = (): UserRole | null => {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const decoded = jwtDecode<JwtPayload>(token);
    const role = decoded.groups?.[0] as UserRole;
    return role ?? null;
  } catch {
    return null;
  }
};

/**
 * Decode the JWT stored in localStorage and return the userId.
 * Returns null if no token or token is invalid.
 */
export const getUserIdFromToken = (): number | null => {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const decoded = jwtDecode<JwtPayload>(token);
    return decoded.userId ?? null;
  } catch {
    return null;
  }
};

/**
 * Redirect path based on role after login.
 */
export const getRedirectPathByRole = (role: UserRole | null): string => {
  switch (role) {
    case "ADMIN":
      return "/admin";
    case "CUSTOMER":
      return "/customer";
    case "DRIVER":
      return "/driver";
    default:
      return "/login";
  }
};
