import React, { useContext, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import Navbar from "../componet/Navbar";
import { Appcontex } from "../contex/Appcontex";
import BookCard from "../components/books/BookCard";
import EmptyState from "../components/common/EmptyState";
import Loader from "../components/common/Loader";
import { BOOK_CONDITIONS, BOOK_GENRES } from "../constants/appConfig";
import { bookService } from "../services/bookService";
import { swapService } from "../services/swapService";

const Books = () => {
  const { user, books, setbooks } = useContext(Appcontex);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: "", genre: "", condition: "" });

  const getBooks = async () => {
    setLoading(true);
    try {
      const { data } = await bookService.list(filters);
      if (data.success) setbooks(data.books);
    } catch (error) {
      toast.error(error.message || "Failed to load books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getBooks();
  }, []);

  const handleSwapRequest = async (book) => {
    const ownerId = typeof book.ownerId === "object" ? book.ownerId._id : book.ownerId;
    try {
      const { data } = await swapService.create({ bookId: book._id, ownerId });
      if (data.success) toast.success(data.message || "Request sent");
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    }
  };

  const activeBooks = useMemo(() => books || [], [books]);

  return (
    <>
      <Navbar />
      <div className="book-container">
        <div className="book-toolbar">
          <input placeholder="Search by title or author" value={filters.search} onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))} />
          <select value={filters.genre} onChange={(e) => setFilters((prev) => ({ ...prev, genre: e.target.value }))}>
            <option value="">All genres</option>
            {BOOK_GENRES.map((genre) => <option key={genre} value={genre}>{genre}</option>)}
          </select>
          <select value={filters.condition} onChange={(e) => setFilters((prev) => ({ ...prev, condition: e.target.value }))}>
            <option value="">All conditions</option>
            {BOOK_CONDITIONS.map((condition) => <option key={condition} value={condition}>{condition}</option>)}
          </select>
          <button className="swapbtn" onClick={getBooks}>Apply</button>
        </div>

        {loading ? <Loader message="Loading books..." /> : activeBooks.length ? (
          <div className="books">
            {activeBooks.map((book) => (
              <BookCard key={book._id} book={book} currentUserId={user?._id} onRequestSwap={handleSwapRequest} />
            ))}
          </div>
        ) : <EmptyState title="No books found" description="Try changing filters or add the first book." />}
      </div>
    </>
  );
};

export default Books;
