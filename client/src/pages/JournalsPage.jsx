import { useState, useEffect } from "react";
import { getItems, deleteItem } from "../api/bookshopApi";
import JournalForm from "../components/JournalForm";

export default function JournalsPage() {
  const [journals, setJournals] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchJournals = async () => {
    try {
      const res = await getItems("journals");
      setJournals(res || []);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch journals.");
    }
  };

  useEffect(() => {
    fetchJournals();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Journals</h1>
      <JournalForm
        journal={editing}
        onSave={() => {
          setEditing(null);
          fetchJournals();
        }}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {journals.map((journal) => (
          <div key={journal.id} className="p-4 border rounded-lg shadow">
            <h2 className="font-bold">{journal.title}</h2>
            <p>{journal.author}</p>
            <div className="mt-2">
              <button
                className="btn btn-sm btn-warning mr-2"
                onClick={() => setEditing(journal)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-error"
                onClick={async () => {
                  if (window.confirm("Delete this journal?")) {
                    await deleteItem("journals", journal.id);
                    fetchJournals();
                  }
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
