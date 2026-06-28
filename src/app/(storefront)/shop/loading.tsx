import { ProductGridSkeleton } from "@/components/ui/skeletons";

export default function ShopLoading() {
  return (
    <div className="container-luxe py-16">
      <ProductGridSkeleton count={9} />
    </div>
  );
}
