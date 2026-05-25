"use client";
import UserCard from "@/components/fragments/card/admin/user-card";
import LogoutButton from "@/components/ui/button/logout-button";
import Link from "next/link";
import { useGetUserList } from "@/features/admin/use-get-user-list";
import { useDeleteUser } from "@/features/admin/use-delete-user";
import { RefreshCw, Users } from "lucide-react";

export default function ListUserPage() {
  const { data: users = [], isLoading, isError, refetch } = useGetUserList();
  const { mutate: deleteUser } = useDeleteUser();

  return (
    <div className="max-w-4xl mx-auto space-y-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
          <p className="text-gray-500 text-sm">Manage system users and their roles.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => refetch()}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium shadow-sm"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <Link href="/admin/create">
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm">
              <span className="hidden sm:inline">Create User</span>
              <span className="sm:hidden">New</span>
            </button>
          </Link>
          <LogoutButton />
        </div>
      </div>

      <div className="bg-gray-50/50 rounded-xl min-h-[400px] border border-gray-100 p-2 sm:p-4">
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400 gap-3">
            <RefreshCw className="w-6 h-6 animate-spin text-blue-400" />
            <p>Loading users...</p>
          </div>
        )}

        {isError && (
          <div className="flex flex-col items-center justify-center py-20 text-red-500">
            <p>Failed to load users.</p>
          </div>
        )}

        {!isLoading && !isError && users.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Users className="w-12 h-12 mb-3 text-gray-300" />
            <p>No users found.</p>
          </div>
        )}

        {!isLoading && !isError && users.length > 0 && (
          <div className="flex flex-col gap-3">
            {users.map((user) => (
              <UserCard 
                key={user.id} 
                user={user} 
                onDelete={(id) => deleteUser(id)} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
