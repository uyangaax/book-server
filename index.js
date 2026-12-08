import express from "express";
import { BOOKS } from "./book.js";

const app = express();

app.get("/", (req, res) => {
  res.send("📚 Номын сангийн server ажиллаж байна!");
});

app.get("/books/random", (req, res) => {
  const index = Math.floor(Math.random() * BOOKS.length);
  const randomBook = BOOKS[index];

  res.json(randomBook);
});

app.get("/books", (req, res) => {
  const { genre, comics, maxPrice, minPages } = req.query;
  let result = BOOKS;
  if (genre) {
    const filteredBooks = BOOKS.filter((book) => book.genre === genre);
    result = filteredBooks;
  }
  if (comics) {
    const filteredBooks = BOOKS.filter((book) => book.genre === comics);
    result = filteredBooks;
  }

  if (maxPrice) {
    const filteredBooks = BOOKS.filter(
      (book) => book.price <= Number(maxPrice),
    );
    result = filteredBooks;
  }

  if (minPages) {
    const filteredBooks = BOOKS.filter(
      (book) => book.pages <= Number(minPages),
    );
    result = filteredBooks;
  }

  res.json(result.map((book) => book.title));
});

app.get("/books/genre/maxPrice", (req, res) => {
  const { genre, maxPrice } = req.query;
  let result = BOOKS;
  if (genre) {
    const filteredBooks = BOOKS.filter((book) => book.genre === genre);
    result = filteredBooks;
  }

  if (maxPrice) {
    const filteredBooks = BOOKS.filter(
      (book) => book.price <= Number(maxPrice),
    );
    result = filteredBooks;
  }

  res.json(result.map((book) => book.title));
});

app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  const book = BOOKS.find((book) => book.id === id);

  if (!book) {
    return res.status(404).json({
      error: "Ном олдсонгүй",
    });
  }

  res.json(book);
});

app.get("/books/:id/author", (req, res) => {
  const id = Number(req.params.id);

  const book = BOOKS.find((book) => book.id === id);

  if (!book) {
    return res.status(404).json({
      error: "Ном олдсонгүй",
    });
  }

  res.json({
    title: book.title,
    author: book.author,
  });
});

app.listen(4000, (error) => {
  if (error) throw error;

  console.log("Server: http://localhost:4000");
});
