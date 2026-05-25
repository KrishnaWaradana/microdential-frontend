import Button from "@/components/ui/button/button";
import Link from "next/link";
import { User } from "@/types/user.types";

interface UserCardProps {
  user: User;
  onDelete: (id: number) => void;
}

export default function UserCard({ user, onDelete }: UserCardProps) {
  return (
    <div className="border p-4 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center w-full bg-white gap-4">
      <div className="space-y-1">
        <p className="font-semibold text-gray-800">{user.name}</p>
        <p className="text-sm text-gray-600">Phone: {user.phone}</p>
        <p className="text-sm text-gray-600">Email: {user.email}</p>
        <p className="text-sm text-gray-600">
          Role: <span className="font-medium text-blue-600">{user.role}</span>
        </p>
      </div>

      <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0 justify-end">
        <Link href={`/admin/user/${user.id}`}>
          <Button className="bg-orange-500 text-xs">Detail</Button>
        </Link>
        <Link href={`/admin/edit/${user.id}`}>
          <Button className="bg-green-600 text-xs">Edit</Button>
        </Link>
        <Button
          className="bg-red-500 text-xs"
          onClick={() => {
            if (confirm("Are you sure you want to delete this user?")) {
              onDelete(user.id);
            }
          }}
        >
          Delete
        </Button>
      </div>
    </div>
  );
}
