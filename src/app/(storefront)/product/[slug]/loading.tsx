export default function ProductLoading() {
  return (
    <div className="container-luxe grid gap-10 py-16 lg:grid-cols-2 lg:gap-16">
      <div className="skeleton aspect-[4/5] w-full" />
      <div className="space-y-5">
        <div className="skeleton h-3 w-20" />
        <div className="skeleton h-9 w-3/4" />
        <div className="skeleton h-4 w-32" />
        <div className="skeleton h-7 w-28" />
        <div className="skeleton h-20 w-full" />
        <div className="skeleton h-12 w-full" />
        <div className="skeleton h-12 w-full" />
      </div>
    </div>
  );
}
