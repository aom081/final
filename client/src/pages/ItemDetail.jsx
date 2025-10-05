import { useParams, Link, useNavigate } from "react-router-dom";
import { useItems } from "../context/ItemsContext";
import StatusBadge from "../components/StatusBadge";
import ErrorMessage from "../components/ErrorMessage";
import { useState } from "react";

export default function ItemDetail() {
  const { id } = useParams();
  const { items, deleteItem } = useItems();
  const item = items.find((i) => i.itemId === id);
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  if (!item)
    return (
      <div className="space-y-4">
        <p>Item not found.</p>
        <Link to="/items" className="link">
          Back
        </Link>
      </div>
    );

  const handleDelete = async () => {
    if (!confirm("Delete this item?")) return;
    setDeleting(true);
    try {
      await deleteItem(item.itemId);
      navigate("/items");
    } catch (e) {
      setError(e.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{item.title}</h1>
        <div className="flex gap-2">
          <Link to={`/items/${item.itemId}/edit`} className="btn btn-sm">
            Edit
          </Link>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="btn btn-error btn-sm"
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
      <ErrorMessage error={error} />
      <div className="flex gap-6">
        {item.coverImage && (
          <img
            alt={item.title}
            src={item.coverImage}
            className="w-40 object-cover rounded"
          />
        )}
        <div className="space-y-2">
          <StatusBadge status={item.status} />
          <p>
            <strong>Author:</strong> {item.author}
          </p>
          <p>
            <strong>Type:</strong> {item.type || item.itemType}
          </p>
          <p>
            <strong>Year:</strong> {item.publishYear}
          </p>
          <p>
            <strong>Publisher:</strong> {item.publisher}
          </p>
          <p>
            <strong>Location:</strong> {item.location}
          </p>
          {item.description && (
            <p className="max-w-prose whitespace-pre-wrap">
              {item.description}
            </p>
          )}
        </div>
      </div>
      <Link to="/items" className="link">
        Back to list
      </Link>
    </div>
  );
}
