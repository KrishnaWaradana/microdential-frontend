import DriverDashboardPage from "@/components/pages/driver/driver-dashboard-page";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Driver Dashboard | Order Management",
};

export default function DriverPage() {
  return <DriverDashboardPage />;
}