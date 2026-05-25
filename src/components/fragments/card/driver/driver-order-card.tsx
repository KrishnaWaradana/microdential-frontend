import { Order } from "@/types/order.types";
import { MapPin, Navigation, Package, User } from "lucide-react";
import Button from "@/components/ui/button/button";

interface DriverOrderCardProps {
  order: Order;
  currentUserId: number;
  onAccept: (orderId: number) => void;
  onUpdateStatus: (orderId: number, status: "CREATED" | "PROCESS" | "COMPLETED") => void;
  isAccepting?: boolean;
  isUpdating?: boolean;
}

const statusColorMap: Record<Order["status"], string> = {
  CREATED: "bg-yellow-100 text-yellow-800 border-yellow-300",
  PROCESS: "bg-blue-100 text-blue-800 border-blue-300",
  COMPLETED: "bg-green-100 text-green-800 border-green-300",
};

export default function DriverOrderCard({
  order,
  currentUserId,
  onAccept,
  onUpdateStatus,
  isAccepting,
  isUpdating,
}: DriverOrderCardProps) {
  const isMyOrder = order.driverId === currentUserId;
  const isAvailable = order.status === "CREATED" && !order.driverId;

  return (
    <div className="border border-gray-200 p-5 rounded-xl flex flex-col gap-4 w-full bg-white shadow-sm hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <Package className="w-4 h-4 text-orange-500" />
            Order #{order.id}
          </h3>
          <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
            <User className="w-3 h-3" /> Customer ID: {order.customerId}
          </p>
        </div>
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full border ${statusColorMap[order.status]}`}
        >
          {order.status}
        </span>
      </div>

      {/* Locations */}
      <div className="flex flex-col gap-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
        <div className="flex items-start gap-3">
          <div className="bg-orange-100 p-1.5 rounded-full mt-0.5">
            <MapPin className="w-4 h-4 text-orange-600" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Pickup</p>
            <p className="text-sm font-medium text-gray-800">{order.pickup}</p>
          </div>
        </div>
        
        <div className="w-0.5 h-4 bg-gray-300 ml-[15px] -my-1 rounded-full" />
        
        <div className="flex items-start gap-3">
          <div className="bg-blue-100 p-1.5 rounded-full mt-0.5">
            <Navigation className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Destination</p>
            <p className="text-sm font-medium text-gray-800">{order.destination}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="pt-2 flex justify-end gap-2 border-t border-gray-100">
        {isAvailable && (
          <Button
            onClick={() => onAccept(order.id)}
            disabled={isAccepting}
            className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 shadow-sm"
          >
            {isAccepting ? "Accepting..." : "Accept Order"}
          </Button>
        )}

        {isMyOrder && order.status === "PROCESS" && (
          <Button
            onClick={() => onUpdateStatus(order.id, "COMPLETED")}
            disabled={isUpdating}
            className="w-full sm:w-auto bg-green-600 hover:bg-green-700 shadow-sm"
          >
            {isUpdating ? "Completing..." : "Complete Order"}
          </Button>
        )}
      </div>
    </div>
  );
}
