export default function Loading({ label = "Loading..." }) {
  return (
    <div className="flex items-center justify-center py-10">
      <span className="loading loading-spinner loading-md mr-2" />
      {label}
    </div>
  );
}
