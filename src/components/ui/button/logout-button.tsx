"use client";
import { useRouter } from "next/navigation";
import Button from "./button";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <Button className="bg-red-500 text-xs" onClick={handleLogout}>
      Logout
    </Button>
  );
}
