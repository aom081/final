import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "../components/NavBar";
import Dashboard from "../pages/Dashboard";
import ItemsList from "../pages/ItemsList";
import ItemDetail from "../pages/ItemDetail";
import ItemCreateEdit from "../pages/ItemCreateEdit";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-base-200">
        <NavBar />
        <main className="container mx-auto px-4 pb-10">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/items" element={<ItemsList />} />
            <Route path="/items/new" element={<ItemCreateEdit />} />
            <Route path="/items/:id" element={<ItemDetail />} />
            <Route path="/items/:id/edit" element={<ItemCreateEdit />} />
            <Route path="*" element={<div className="p-10">Not Found</div>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
