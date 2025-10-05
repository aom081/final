import clsx from "clsx";

const colors = {
  AVAILABLE: "badge-success",
  BORROWED: "badge-warning",
  RESERVED: "badge-info",
  LOST: "badge-error",
  MAINTENANCE: "badge-secondary",
};

export default function StatusBadge({ status }) {
  return (
    <span className={clsx("badge", colors[status] || "badge-outline")}>
      {status}
    </span>
  );
}
