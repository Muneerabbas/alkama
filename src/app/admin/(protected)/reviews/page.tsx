import { listAdminReviews } from "@/services/admin-reviews";
import { ReviewsManager } from "@/components/admin/reviews-manager";

export const metadata = { title: "Reviews" };

export default async function ReviewsPage() {
  const reviews = await listAdminReviews();
  return <ReviewsManager reviews={reviews} />;
}
