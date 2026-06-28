import { listAdminCoupons } from "@/services/admin-coupons";
import { CouponsManager } from "@/components/admin/coupons-manager";

export const metadata = { title: "Coupons" };

export default async function CouponsPage() {
  const coupons = await listAdminCoupons();
  return <CouponsManager coupons={coupons} />;
}
