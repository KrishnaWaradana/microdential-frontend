import EditOrderPage from "@/components/pages/customer/edit-order-page";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Edit Order | Order Management",
};

export default async function EditOrder({ params }: { params: Promise<{ Id: string }> }) {
  const resolvedParams = await params;
  return <EditOrderPage id={Number(resolvedParams.Id)} />;
}
