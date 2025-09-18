import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const BooksContext = createContext();

const API_BASE = "http://localhost:3000/books";

export const BooksProvider = ({ children }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all books on mount
  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(API_BASE);
        setBooks(res.data.reverse());
      } catch (err) {
        console.error("Failed to fetch books:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  // Add new book
  const addBook = async (book) => {
    try {
      const res = await axios.post(API_BASE, book);
      setBooks((prev) => [...prev, res.data]);
    } catch (error) {
      console.error("Add book error:", error);
      throw error;
    }
  };

  // Update existing book
  const updateBook = async (id, book) => {
    try {
      const res = await axios.patch(`${API_BASE}/${id}`, book);
      setBooks((prev) =>
        prev.map((b) => (b.id === id ? res.data : b))
      );
    } catch (error) {
      console.error("Update book error:", error);
      throw error;
    }
  };

  // Delete a book
  const deleteBook = async (id) => {
    try {
      await axios.delete(`${API_BASE}/${id}`);
      setBooks((prev) => prev.filter((b) => b.id !== id));
    } catch (error) {
      console.error("Delete book error:", error);
      throw error;
    }
  };

  return (
    <BooksContext.Provider
      value={{ books, loading, error, addBook, updateBook, deleteBook }}
    >
      {children}
    </BooksContext.Provider>
  );
};

export const useBooks = () => useContext(BooksContext);
