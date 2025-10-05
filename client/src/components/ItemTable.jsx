import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function ItemTable({ items }) {
  if (!items.length) return <div className="italic">No items.</div>;
  return (
    <div className="overflow-x-auto">
      <table className="table table-zebra table-sm">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Type</th>
            <th>Status</th>
            <th>Year</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((it) => (
            <tr key={it.itemId}>
              <td>{it.title}</td>
              <td>{it.author}</td>
              <td>{it.type || it.itemType}</td>
              <td>
                <StatusBadge status={it.status} />
              </td>
              <td>{it.publishYear}</td>
              <td>
                <Link className="link link-primary" to={`/items/${it.itemId}`}>
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
