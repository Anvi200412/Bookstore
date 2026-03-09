

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import "../Styles/Category.css";

// function Categories() {
//   const navigate = useNavigate();

//   const [books, setBooks] = useState([]);
//   const [category, setCategory] = useState("fiction");
//   const [search, setSearch] = useState("");

//   const [showAddForm, setShowAddForm] = useState(false);
//   const [newBookTitle, setNewBookTitle] = useState("");
//   const [newBookImage, setNewBookImage] = useState("");

//   const categories = ["fiction", "science", "history", "fantasy", "horror"];

//   const fetchBooks = async (cat) => {
//     try {
//       const res = await axios.get(
//         `https://openlibrary.org/subjects/${cat}.json?limit=12`
//       );

//       const works = res.data.works;

//       const booksWithCovers = works.map((book) => ({
//         ...book,
//         coverUrl: book.cover_id
//           ? `https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`
//           : null,
//       }));

//       setBooks(booksWithCovers);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   useEffect(() => {
//     fetchBooks(category);
//   }, [category]);

//   const addBook = (book) => {
//     const stored = JSON.parse(localStorage.getItem("myBooks")) || [];
//     const updated = [...stored, book];
//     localStorage.setItem("myBooks", JSON.stringify(updated));
//     navigate("/mybook");
//   };

//   const handleManualAdd = () => {
//     if (!newBookTitle) return alert("Enter Book Title");

//     const newBook = {
//       title: newBookTitle,
//       coverUrl: newBookImage || null,
//     };

//     addBook(newBook);

//     // Reset form
//     setNewBookTitle("");
//     setNewBookImage("");
//     setShowAddForm(false);
//   };

//   const filteredBooks = books.filter((book) =>
//     book.title.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div>
//       <h2 style={{ textAlign: "center" }}>Category Wise Books</h2>

//       {/* SEARCH + ADD MANUAL BUTTON */}
//       <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginBottom: 20 }}>
//         <input
//           type="text"
//           placeholder="Search Book..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           style={{ padding: "10px 15px", borderRadius: 25, border: "1px solid #ccc", outline: "none", width: 320 }}
//         />
//         <button
//           onClick={() => setShowAddForm(!showAddForm)}
//           style={{ marginLeft: 10, padding: "10px 18px", borderRadius: 25, border: "none", background: "#4a6cf7", color: "#fff", cursor: "pointer" }}
//         >
//           Add Book Manually
//         </button>
//       </div>

//       {/* MANUAL ADD FORM */}
//       {showAddForm && (
//         <div style={{ display: "flex", justifyContent: "center", marginBottom: 20, gap: "10px" }}>
//           <input
//             type="text"
//             placeholder="Book Title"
//             value={newBookTitle}
//             onChange={(e) => setNewBookTitle(e.target.value)}
//             style={{ padding: "10px", borderRadius: 8, border: "1px solid #ccc", outline: "none" }}
//           />
//           <input
//             type="text"
//             placeholder="Cover Image URL (optional)"
//             value={newBookImage}
//             onChange={(e) => setNewBookImage(e.target.value)}
//             style={{ padding: "10px", borderRadius: 8, border: "1px solid #ccc", outline: "none" }}
//           />
//           <button
//             onClick={handleManualAdd}
//             style={{ padding: "10px 15px", borderRadius: 8, border: "none", background: "#28a745", color: "#fff", cursor: "pointer" }}
//           >
//             Add
//           </button>
//         </div>
//       )}

//       {/* CATEGORY BUTTONS */}
//       <div className="category-buttons">
//         {categories.map((cat) => (
//           <button key={cat} onClick={() => setCategory(cat)}>
//             {cat}
//           </button>
//         ))}
//       </div>

//       {/* BOOK CARDS */}
//       <div className="book-container">
//         {filteredBooks.map((book, index) => (
//           <div className="book-card" key={index}>
//             {book.coverUrl ? (
//               <img src={book.coverUrl} alt={book.title} />
//             ) : (
//               <div className="no-image">No Image</div>
//             )}
//             <h4>{book.title}</h4>
//             <button
//               onClick={() => addBook(book)}
//               style={{ background: "#4a6cf7" }}
//             >
//               Add
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Categories;


import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../Styles/Category.css";

function Categories() {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [category, setCategory] = useState("fiction");
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [newBookTitle, setNewBookTitle] = useState("");
  const [newBookImage, setNewBookImage] = useState("");

  const categories = ["fiction", "science", "history", "fantasy", "horror"];

  // Fetch API books
  const fetchBooks = async (cat) => {
    try {
      const res = await axios.get(
        `https://openlibrary.org/subjects/${cat}.json?limit=12`
      );
      const works = res.data.works;
      const booksWithCovers = works.map((book) => ({
        ...book,
        coverUrl: book.cover_id
          ? `https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`
          : null,
      }));
      setBooks(booksWithCovers);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchBooks(category);
  }, [category]);

  // Add book
  const addBook = (book) => {
    const stored = JSON.parse(localStorage.getItem("myBooks")) || [];
    const updated = [...stored, book];
    localStorage.setItem("myBooks", JSON.stringify(updated));
    toast.success("📚 Book Added Successfully!");
    navigate("/mybook");
  };

  const handleManualAdd = () => {
    if (!newBookTitle.trim()) return toast.error("Enter Book Title!");

    const newBook = {
      title: newBookTitle,
      coverUrl: newBookImage || null,
    };

    addBook(newBook);

    setShowModal(false);
    setNewBookTitle("");
    setNewBookImage("");
  };

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Category Wise Books</h2>

      {/* Search + Add Manual Button */}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Search Book..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px 15px", borderRadius: 25, border: "1px solid #ccc", outline: "none", width: 320 }}
        />
        <button
          onClick={() => setShowModal(true)}
          style={{ marginLeft: 10, padding: "10px 18px", borderRadius: 25, border: "none", background: "#4a4a4b", color: "#fff", cursor: "pointer" }}
        >
          Add Book
        </button>
      </div>

      {/* Modal Form */}
      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Add New Book</h3>
            <input
              type="text"
              placeholder="Book Title"
              value={newBookTitle}
              onChange={(e) => setNewBookTitle(e.target.value)}
            />
            <input
              type="text"
              placeholder="Cover Image URL (Optional)"
              value={newBookImage}
              onChange={(e) => setNewBookImage(e.target.value)}
            />
            <button onClick={handleManualAdd}>Add</button>
          </div>
        </div>
      )}

      {/* Category Buttons */}
      <div className="category-buttons">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setCategory(cat)}>
            {cat}
          </button>
        ))}
      </div>

      {/* Book Grid */}
      <div className="book-container">
        {filteredBooks.map((book, index) => (
          <div className="book-card" key={index}>
            {book.coverUrl ? (
              <img src={book.coverUrl} alt={book.title} />
            ) : (
              <div className="no-image">No Image</div>
            )}
            <h4>{book.title}</h4>
            <button onClick={() => addBook(book)} style={{ background: "#4a6cf7" }}>
              Add
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;