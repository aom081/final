import { useState, useEffect } from "react";
import { getItems, deleteItem } from "../api/bookshopApi";
import BookForm from "../components/BookForm";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchBooks = async () => {
    try {
      const res = await getItems("books");
      setBooks(res || []);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch books.");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Books</h1>
      <BookForm
        book={editing}
        onSave={() => {
          setEditing(null);
          fetchBooks();
        }}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {books.map((book) => (
          <div key={book.id} className="p-4 border rounded-lg shadow">
            <h2 className="font-bold">{book.title}</h2>
            <p>{book.author}</p>
            <div className="mt-2">
              <button
                className="btn btn-sm btn-warning mr-2"
                onClick={() => setEditing(book)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-error"
                onClick={async () => {
                  if (window.confirm("Delete this book?")) {
                    await deleteItem("books", book.id);
                    fetchBooks();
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
