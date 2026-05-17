import React, { useContext, useEffect, useState } from "react";
import Navbar from "../componet/Navbar";
import { assets } from "../src/assets/assets";
import { Appcontex } from "../contex/Appcontex";
import { bookService } from "../services/bookService";

const authors = [
  { name: "Kavi Kag", image: assets.kagbapu },
  { name: "William Shakespeare", image: assets.william },
  { name: "J. K. Rowling", image: assets.jk_rowling },
  { name: "Stephen King", image: assets.stephen_king },
  { name: "Rabindranath Tagore", image: assets.rv },
];

const Home = () => {
  const { setbooks } = useContext(Appcontex);
  const [popularBooks, setPopularBooks] = useState([]);

  useEffect(() => {
    const loadBooks = async () => {
      try {
        const { data } = await bookService.list();
        setPopularBooks((data.books || []).slice(0, 6));
        setbooks(data.books || []);
      } catch (error) {
        setPopularBooks([]);
      }
    };

    loadBooks();
  }, [setbooks]);

  return (
    <>
      <Navbar />
      <div className="home-body">
        <div className="home-intro">
          <div className="home-intro1">
            <h1>Swap Stories, Not Shelves</h1>
            <p>List books you own, discover reads from nearby readers, and send swap requests with a clean request workflow.</p>
            <button>Explore Books</button>
          </div>
          <img className="home-introimg" src={assets.mainbook} alt="Featured book" />
        </div>

        <div className="popular-authors">
          <h2>Popular Authors</h2>
          <div className="author-circles">
            {authors.map((author) => (
              <div className="author-circle" key={author.name}>
                <img src={author.image} alt={author.name} />
                <p>{author.name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="popular-books">
          <h2>Recently Added Books</h2>
          <div className="book-cards">
            {popularBooks.map((book) => (
              <div key={book._id} className="book-card">
                <img src={book.imageUrl} className="book-image" alt={book.title} />
                <h4>{book.title}</h4>
                <p>{book.author}</p>
                <p>{book.status}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
