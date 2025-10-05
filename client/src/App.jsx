import "./App.css";
import { ItemsProvider } from "./context/ItemsContext";
import AppRouter from "./routers/AppRouter";

export default function App() {
  return (
    <ItemsProvider>
      <AppRouter />
    </ItemsProvider>
  );
}
