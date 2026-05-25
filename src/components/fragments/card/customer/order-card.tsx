import Button from "@/components/ui/button/button";
import { Order } from "@/types/order.types";
import Link from "next/link";

interface OrderCardProps {
  order: Order;
  onDelete?: (id: number) => void;
}

const statusColorMap: Record<Order["status"], string> = {
  CREATED: "bg-yellow-100 text-yellow-800 border-yellow-300",
  PROCESS: "bg-blue-100 text-blue-800 border-blue-300",
  COMPLETED: "bg-green-100 text-green-800 border-green-300",
};

export default function OrderCard({ order, onDelete }: OrderCardProps) {
  return (
    <div className="border p-4 rounded-lg flex justify-between items-start w-full">
      {/* Info */}
      <div>
        <p className="font-semibold">Order #{order.id}</p>
        <p className="text-sm">Customer ID: {order.customerId}</p>
        <p className="text-sm">Pickup: {order.pickup}</p>
        <p className="text-sm">Destination: {order.destination}</p>
        <span
          className={`inline-block mt-1 text-xs font-medium px-2.5 py-0.5 rounded-full border ${statusColorMap[order.status]}`}
        >
          {order.status}
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Link href={`/customer/order/${order.id}`}>
          <Button className="bg-orange-500 text-xs">Detail</Button>
        </Link>
        <Link href={`/customer/order/edit/${order.id}`}>
          <Button className="bg-green-600 text-xs">Edit</Button>
        </Link>
        <Button
          className="bg-red-500 text-xs"
          onClick={() => {
            if (confirm("Are you sure you want to delete this order?")) {
              onDelete?.(order.id);
            }
          }}
        >
          Delete
        </Button>
      </div>
    </div>
  );
}