import DetailOrderPage from '@/components/pages/customer/detail-order-page';

export default async function OrderDetailPage({ params }: { params: Promise<{ Id: string }> }) {
  const resolvedParams = await params;
  return <DetailOrderPage id={resolvedParams.Id} />;
}