import { Filters } from "./components/Filters";
import { Input } from "./components/Input";
import { List } from "./components/List";
import { AppProvider } from "./context/AppContext";

export default function App() {
  return (
    <AppProvider>
      <main className="app">
        <Input />
        <Filters />
        <List />
      </main>
    </AppProvider>
  );
}
