import React from "react";

const BookCard = ({ book, currentUserId, onRequestSwap }) => {
  const ownerId = typeof book.ownerId === "object" ? book.ownerId?._id : book.ownerId;
  const isOwner = currentUserId && ownerId === currentUserId;
  const canSwap = currentUserId && !isOwner && book.status === "Available";

  return (
    <div className="bok">
      <img src={book.imageUrl} style={{ width: "180px" }} alt={book.title} />
      <h4>{book.title}</h4>
      <p>{book.author}</p>
      <p>{book.condition} · {book.genre || "Other"}</p>
      <p>{book.status}</p>
      {book.ownerId?.name && <p>Owner: {book.ownerId.name}</p>}
      {canSwap && (
        <button className="swapbtn" onClick={() => onRequestSwap(book)}>
          Request Swap
        </button>
      )}
      {isOwner && <span className="owner-badge">Your book</span>}
    </div>
  );
};

export default BookCard;
