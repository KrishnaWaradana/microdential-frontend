"use client";

import { useState } from "react";
import { useGetOrderList } from "@/features/order/use-get-order-list";
import { useAcceptOrder } from "@/features/order/use-accept-order";
import { useUpdateOrder } from "@/features/order/use-update-order";
import DriverOrderCard from "@/components/fragments/card/driver/driver-order-card";
import { RefreshCw, PackageX } from "lucide-react";
import { getUserIdFromToken } from "@/libs/options";
import LogoutButton from "@/components/ui/button/logout-button";

export default function DriverDashboardPage() {
  const currentDriverId = getUserIdFromToken() || 0;
  const { data: orders, isLoading, isError, refetch } = useGetOrderList();
  const { mutate: acceptOrder, isPending: isAccepting } = useAcceptOrder();
  const { mutate: updateOrder, isPending: isUpdating } = useUpdateOrder();

  const [activeTab, setActiveTab] = useState<"AVAILABLE" | "MY_ORDERS">("AVAILABLE");

  const availableOrders = orders?.filter((o) => o.status === "CREATED" && !o.driverId) || [];
  const myOrders = orders?.filter((o) => o.driverId === currentDriverId) || [];

  const handleAccept = (orderId: number) => {
    if (!currentDriverId) {
      alert("Error: Driver ID not found. Please re-login.");
      return;
    }
    acceptOrder(
      { id: orderId, payload: { driverId: currentDriverId } },
      {
        onSuccess: () => {
          setActiveTab("MY_ORDERS"); // Auto switch to active orders tab
        },
        onError: (err: any) => {
          alert("Failed to accept order: " + (err?.response?.data?.message || err.message));
        }
      }
    );
  };

  const handleUpdateStatus = (orderId: number, status: "CREATED" | "PROCESS" | "COMPLETED") => {
    updateOrder(
      { id: orderId, payload: { status } },
      {
        onError: (err: any) => {
          alert("Failed to update status: " + (err?.response?.data?.message || err.message));
        }
      }
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Driver Dashboard</h1>
          <p className="text-gray-500 text-sm">Manage and accept customer orders.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => refetch()}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium shadow-sm"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <LogoutButton />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "AVAILABLE"
              ? "border-orange-500 text-orange-600 bg-orange-50/50"
              : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
          }`}
          onClick={() => setActiveTab("AVAILABLE")}
        >
          Available Orders
          <span className="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
            {availableOrders.length}
          </span>
        </button>
        <button
          className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "MY_ORDERS"
              ? "border-orange-500 text-orange-600 bg-orange-50/50"
              : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
          }`}
          onClick={() => setActiveTab("MY_ORDERS")}
        >
          My Active Orders
          <span className="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
            {myOrders.length}
          </span>
        </button>
      </div>

      {/* List Content */}
      <div className="bg-gray-50/50 rounded-xl min-h-[400px] border border-gray-100 p-2 sm:p-4">
        {isLoading && (
          <div className="flex flex-col items-center justify-center h-40 text-gray-400 gap-3">
            <RefreshCw className="w-6 h-6 animate-spin text-orange-400" />
            <p>Loading orders...</p>
          </div>
        )}

        {isError && (
          <div className="flex items-center justify-center h-40 text-red-500 bg-red-50 rounded-lg border border-red-100">
            <p>Failed to load orders. Please try again.</p>
          </div>
        )}

        {!isLoading && !isError && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeTab === "AVAILABLE" && (
              <>
                {availableOrders.length === 0 ? (
                  <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-400">
                    <PackageX className="w-12 h-12 mb-3 text-gray-300" />
                    <p>No available orders right now.</p>
                  </div>
                ) : (
                  availableOrders.map((order) => (
                    <DriverOrderCard
                      key={order.id}
                      order={order}
                      currentUserId={currentDriverId}
                      onAccept={handleAccept}
                      onUpdateStatus={handleUpdateStatus}
                      isAccepting={isAccepting}
                    />
                  ))
                )}
              </>
            )}

            {activeTab === "MY_ORDERS" && (
              <>
                {myOrders.length === 0 ? (
                  <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-400">
                    <PackageX className="w-12 h-12 mb-3 text-gray-300" />
                    <p>You have no active orders.</p>
                  </div>
                ) : (
                  myOrders.map((order) => (
                    <DriverOrderCard
                      key={order.id}
                      order={order}
                      currentUserId={currentDriverId}
                      onAccept={handleAccept}
                      onUpdateStatus={handleUpdateStatus}
                      isUpdating={isUpdating}
                    />
                  ))
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
