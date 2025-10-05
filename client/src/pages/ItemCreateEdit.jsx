import { useNavigate, useParams } from "react-router-dom";
import { useItems } from "../context/ItemsContext";
import ItemForm from "../components/ItemForm";
import { useState } from "react";

export default function ItemCreateEdit() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { items, createItem, updateItem } = useItems();
  const existing = items.find((i) => i.itemId === id);
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    setError(null);
    try {
      if (isEdit) {
        await updateItem(id, values);
        navigate(`/items/${id}`);
      } else {
        const created = await createItem(values);
        navigate(`/items/${created.itemId}`);
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">
        {isEdit ? "Edit Item" : "Add Item"}
      </h1>
      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}
      <ItemForm
        initial={existing}
        submitting={submitting}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
