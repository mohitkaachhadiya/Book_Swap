import React from "react";

const SwapRequestCard = ({ request, mode = "incoming", onAccept, onReject }) => {
  const book = request.bookId;
  const person = mode === "incoming" ? request.requesterId : request.ownerId;

  return (
    <div className="request-item">
      <img src={book?.imageUrl || "https://via.placeholder.com/50x65"} alt={book?.title || "Book"} />
      <div className="request-info">
        <span>{book?.title || "Unknown book"}</span>
        <span>{mode === "incoming" ? "Requester" : "Owner"}: {person?.name || "Unknown"}</span>
        <span>Status: {request.status}</span>
      </div>
      {mode === "incoming" && request.status === "Pending" && (
        <div className="request-buttons">
          <button className="accept" onClick={() => onAccept(request._id)}>Accept</button>
          <button className="ignore" onClick={() => onReject(request._id)}>Ignore</button>
        </div>
      )}
    </div>
  );
};

export default SwapRequestCard;
