// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BooksProvider } from "./context/BooksContext";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BooksProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    </BooksProvider>
  );
}

export default App;
