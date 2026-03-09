import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "../Styles/Category.css";

function Mybook() {
  const [myBooks, setMyBooks] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("myBooks")) || [];
    setMyBooks(stored);
  }, []);

  // Open confirmation modal
  const handleDeleteClick = (index) => {
    setSelectedIndex(index);
    setShowConfirm(true);
  };

  // Confirm deletion
  const confirmDelete = () => {
    const updated = myBooks.filter((_, i) => i !== selectedIndex);
    setMyBooks(updated);
    localStorage.setItem("myBooks", JSON.stringify(updated));
    toast.error("Book Removed ❌");
    setShowConfirm(false);
    setSelectedIndex(null);
  };

  // Cancel deletion
  const cancelDelete = () => {
    setShowConfirm(false);
    setSelectedIndex(null);
  };

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>My Books</h2>

      <div className="book-container">
        {myBooks.map((book, index) => (
          <div className="book-card" key={index}>
            {book.coverUrl ? (
              <img src={book.coverUrl} alt={book.title} />
            ) : (
              <div className="no-image">No Image</div>
            )}
            <h4>{book.title}</h4>
            <button
              className="delete-btn"  style={{ background: "red" }}
              onClick={() => handleDeleteClick(index)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <h4>Are you sure you want to delete this book?</h4>
            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
              <button
                style={{
                  background: "#ccc",
                  color: "#000",
                  padding: "8px 14px",
                  borderRadius: "6px",
                  border: "none",
                  cursor: "pointer",
                }}
                onClick={cancelDelete}
              >
                Cancel
              </button>
              <button
                style={{
                  background: "#e53935",
                  color: "white",
                  padding: "8px 14px",
                  borderRadius: "6px",
                  border: "none",
                  cursor: "pointer",
                }}
                onClick={confirmDelete}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Mybook;