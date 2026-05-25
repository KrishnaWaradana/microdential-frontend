"use client";

import { useGetOrderList } from "@/features/order/use-get-order-list";
import OrderCard from "@/components/fragments/card/customer/order-card";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteOrder } from "@/services/actions/order.actions";
import Link from "next/link";
import { PlusCircle, RefreshCw, AlertCircle } from "lucide-react";
import LogoutButton from "@/components/ui/button/logout-button";
import { getUserIdFromToken } from "@/libs/options";

export default function ListOrderPage() {
  const currentUserId = getUserIdFromToken() || 0;
  const { data: orders = [], isLoading, isError, error } = useGetOrderList();
  const queryClient = useQueryClient();

  const myOrders = orders.filter((order) => order.customerId === currentUserId);

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteOrder(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Customer Dashboard</h1>
          <p className="text-gray-500 text-sm">Manage your orders and track deliveries.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => queryClient.invalidateQueries({ queryKey: ["orders"] })}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium shadow-sm"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <Link href="/customer/order/create">
            <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium shadow-sm">
              <PlusCircle className="h-4 w-4" />
              New Order
            </button>
          </Link>
          <LogoutButton />
        </div>
      </div>

      <div className="bg-gray-50/50 rounded-xl min-h-[400px] border border-gray-100 p-2 sm:p-4">

      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="h-6 w-6 animate-spin text-blue-500 mr-2" />
          <span className="text-gray-500">Loading orders...</span>
        </div>
      )}

      {isError && (
        <div className="flex items-center gap-2 rounded-md bg-red-50 border border-red-200 p-4">
          <AlertCircle className="h-5 w-5 text-red-400 shrink-0" />
          <p className="text-sm text-red-800">
            {(error as Error)?.message ?? "Failed to fetch orders."}
          </p>
        </div>
      )}

      {!isLoading && !isError && myOrders.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <PlusCircle className="w-12 h-12 mb-3 text-gray-300" />
          <p>No orders found. Create your first order!</p>
        </div>
      )}

      {!isLoading && !isError && myOrders.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onDelete={(id) => deleteMutation.mutate(id)}
            />
          ))}
        </div>
      )}
      </div>
    </div>
  );
}