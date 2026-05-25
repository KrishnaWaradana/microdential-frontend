"use client";

import { useGetOrderById } from "@/features/order/use-get-order-by-id";
import { RefreshCw, AlertCircle } from "lucide-react";
import Link from "next/link";
import BackButton from "@/components/ui/button/back-button";
import Button from "@/components/ui/button/button";

const statusColorMap: Record<string, string> = {
  CREATED: "bg-yellow-100 text-yellow-800 border-yellow-300",
  PROCESS: "bg-blue-100 text-blue-800 border-blue-300",
  COMPLETED: "bg-green-100 text-green-800 border-green-300",
};

export default function DetailOrderPage({ id }: { id: string }) {
  const { data: order, isLoading, isError, error } = useGetOrderById(Number(id));

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-10">
        <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
      </div>
    );
  }

  if (isError || !order) {
    const msg =
      (error as any)?.response?.data?.message || // eslint-disable-line @typescript-eslint/no-explicit-any
      (error as Error)?.message ||
      "Order not found";
    return (
      <div className="space-y-4 w-full">
        <h2 className="font-bold text-lg">Detail Order</h2>
        <BackButton />
        <div className="flex items-center gap-2 rounded bg-red-50 border border-red-200 p-4">
          <AlertCircle className="h-5 w-5 text-red-500 shrink-0" />
          <p className="text-red-800">{msg}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 w-full max-w-4xl mx-auto mt-6">
      <h2 className="font-bold text-lg">Detail Order</h2>

      <BackButton />

      <div className="w-full border rounded-lg p-6 bg-white shadow-sm space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold">Order #{order.id}</h3>
            <p className="text-sm text-gray-500">Customer ID: {order.customerId}</p>
          </div>

          <span
            className={`px-3 py-1 text-xs font-semibold rounded-full border ${
              statusColorMap[order.status] ?? "bg-gray-100 text-gray-700"
            }`}
          >
            {order.status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Pickup Location</p>
            <p className="font-medium text-lg">{order.pickup}</p>
          </div>

          <div>
            <p className="text-gray-500">Destination</p>
            <p className="font-medium text-lg">{order.destination}</p>
          </div>
        </div>

        <div className="border-t pt-4 flex justify-between items-end">
          <div className="text-xs text-gray-500 space-y-1">
            <p>
              Created At:{" "}
              {new Date(order.createdAt).toLocaleString(undefined, {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </p>
          </div>
          
          <Link href={`/customer/order/edit/${order.id}`}>
            <Button className="bg-blue-600 text-sm py-2 px-4 shadow-sm hover:bg-blue-700 transition">
              Edit Order
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}