// src/Book.jsx
import { useState } from "react";
import booksData from "./Utils/books"; // pastikan path-nya benar
import "bootstrap/dist/css/bootstrap.min.css";

export default function Book() {
  // simpan data buku di state supaya bisa dimodifikasi
  const [books, setBooks] = useState(booksData);

  // fungsi menambah buku baru
  const addBook = () => {
    const newBook = {
      id: books.length + 1,
      title: "Teknologi Masa Depan",
      author: "Fajar Ramadhan",
      year: 2025,
      description:
        "Buku ini membahas inovasi teknologi yang akan mengubah dunia dalam 10 tahun ke depan.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH95bTfmXBTfpxemC8KCX2zPCd7hEWsn1i2w&s",
    };
    setBooks([...books, newBook]);
  };

  return (
    <>
      {/* Product List Header */}
      <section className="py-5 text-center container">
        <div className="row py-lg-5">
          <div className="col-lg-6 col-md-8 mx-auto">
            <h1 className="fw-light">Daftar Buku Lengkap</h1>
            <p className="lead text-body-secondary">
              Temukan berbagai buku menarik yang bisa menambah wawasanmu.
            </p>
            <button onClick={addBook} className="btn btn-primary my-2 m-2">
              + Tambah Buku
            </button>
          </div>
        </div>
      </section>

      {/* Daftar Buku */}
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
                    height="250"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h5 className="fw-bold">{book.title}</h5>
                    <p className="text-secondary mb-1">{book.author}</p>
                    <small className="text-muted">{book.year}</small>
                    <p className="card-text mt-2">{book.description}</p>
                    <div className="d-flex justify-content-center align-items-center">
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
    </>
  );
}
