import { getHomepageForAdmin } from "@/services/homepage";
import { HomepageEditor } from "@/components/admin/homepage-editor";

export const metadata = { title: "Homepage" };

export default async function HomepageCmsPage() {
  const initial = await getHomepageForAdmin();
  return <HomepageEditor initial={initial} />;
}
