// Home.jsx
import { useState } from "react";
import booksData from "./Utils/books"; // pastikan path sesuai
import 'bootstrap/dist/css/bootstrap.min.css';

function Home() {
  // Gunakan state agar bisa menambah buku baru
  const [books, setBooks] = useState(booksData);

  // Fungsi untuk menambah buku baru (nilai tambah)
  const addBook = () => {
    const newBook = {
      id: books.length + 1,
      title: "Belajar Node.js untuk Pemula",
      author: "Rizky Maulana",
      year: 2025,
      description: "Panduan membuat aplikasi backend menggunakan Node.js dan Express.",
      image: "https://example.com/images/nodejs.jpg",
    };
    setBooks([...books, newBook]);
  };

  return (
    <div className="container">
      {/* Header */}
      <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">
        <div className="col-md-3 mb-2 mb-md-0">
          <a
            href="/"
            className="d-inline-flex align-items-center link-body-emphasis text-decoration-none"
          >
            <i className="fa-solid fa-book fa-sm" style={{ color: "#74C0FC" }}></i>
            <span className="ms-2 fs-4">Toko Buku Al Kautsar</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <div className="container my-5">
        <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg">
          <div className="col-lg-7 p-3 p-lg-5 pt-lg-3">
            <h1 className="display-4 fw-bold lh-1 text-body-emphasis">
              Bangkit dan Runtuhnya Khalifah Abbasiyah
            </h1>
            <p className="lead">
              Memetik hikmah dari berdiri dan runtuhnya kekhalifahan besar dan bersejarah pada masa kejayaan Islam.
            </p>
            <div className="d-grid gap-2 d-md-flex justify-content-md-start mb-4 mb-lg-3">
              <button
                type="button"
                className="btn btn-primary btn-lg px-4 me-md-2 fw-bold"
              >
                Buy Now
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary btn-lg px-4"
              >
                Detail
              </button>
            </div>
          </div>
          <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg">
            <img
              className="rounded-lg-3"
              src="https://www.kautsar.co.id/wp-content/uploads/2025/02/book_bani-abbasiyah.jpg"
              alt="Book cover"
              width="300"
            />
          </div>
        </div>
      </div>

      {/* Product List */}
      <section className="py-5 text-center container">
        <div className="row py-lg-5">
          <div className="col-lg-6 col-md-8 mx-auto">
            <h1 className="fw-light">Rekomendasi Buku</h1>
            <p className="lead text-body-secondary">
              Pilihan buku terbaik untuk kamu yang haus ilmu dan inspirasi.
            </p>
            <button onClick={addBook} className="btn btn-primary my-2 m-2">
              + Tambah Buku
            </button>
          </div>
        </div>
      </section>

      <div className="album py-5 bg-body-tertiary">
        <div className="container">
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
            {books.map((book) => (
              <div className="col" key={book.id}>
                <div className="card shadow-sm align-items-center">
                  <img
                    className="rounded-lg-3 mt-2"
                    src={book.image}
                    alt={book.title}
                    width="180"
                  />
                  <div className="card-body">
                    <h5 className="fw-bold">{book.title}</h5>
                    <p className="text-secondary mb-1">{book.author}</p>
                    <small className="text-muted">{book.year}</small>
                    <p className="card-text mt-2">{book.description}</p>
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="btn-group">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                        >
                          Edit
                        </button>
                      </div>
                      <small className="text-body-secondary">New</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-3 my-4 text-center border-top">
        <p className="text-body-secondary">&copy; 2025 NF Academy</p>
      </footer>
    </div>
  );
}

export default Home;
