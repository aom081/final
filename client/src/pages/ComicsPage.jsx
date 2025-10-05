import { useState, useEffect } from "react";
import { getItems, deleteItem } from "../api/bookshopApi";
import ComicForm from "../components/ComicForm";

export default function ComicsPage() {
  const [comics, setComics] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchComics = async () => {
    try {
      const res = await getItems("comics");
      setComics(res || []);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch comics.");
    }
  };

  useEffect(() => {
    fetchComics();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Comics</h1>
      <ComicForm
        comic={editing}
        onSave={() => {
          setEditing(null);
          fetchComics();
        }}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {comics.map((comic) => (
          <div key={comic.id} className="p-4 border rounded-lg shadow">
            <h2 className="font-bold">{comic.title}</h2>
            <p>{comic.author}</p>
            <div className="mt-2">
              <button
                className="btn btn-sm btn-warning mr-2"
                onClick={() => setEditing(comic)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-error"
                onClick={async () => {
                  if (window.confirm("Delete this comic?")) {
                    await deleteItem("comics", comic.id);
                    fetchComics();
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
