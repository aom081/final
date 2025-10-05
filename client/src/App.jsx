import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import BooksPage from "./pages/BooksPage";
import JournalsPage from "./pages/JournalsPage";
import ComicsPage from "./pages/ComicsPage";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-base-200">
        <header className="navbar bg-primary text-primary-content p-4">
          <Link to="/" className="btn btn-ghost normal-case text-xl">
            Bookshop
          </Link>
          <div className="flex-1"></div>
          <Link to="/books" className="btn btn-ghost">
            Books
          </Link>
          <Link to="/journals" className="btn btn-ghost">
            Journals
          </Link>
          <Link to="/comics" className="btn btn-ghost">
            Comics
          </Link>
        </header>

        <main className="p-6">
          <Routes>
            <Route path="/books" element={<BooksPage />} />
            <Route path="/journals" element={<JournalsPage />} />
            <Route path="/comics" element={<ComicsPage />} />
            <Route
              path="/"
              element={
                <h1 className="text-3xl font-bold">Welcome to Bookshop</h1>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
