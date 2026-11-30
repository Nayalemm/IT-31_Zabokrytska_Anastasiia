
"use client";

import { useState } from "react";

type Book = {
  id: number;
  title: string;
  author: string;
  genre: string;
};

type InteractiveListProps = {
  books: Book[];
};

export default function InteractiveList({ books }: InteractiveListProps) {
  const [search, setSearch] = useState("");
  const [fantasyOnly, setFantasyOnly] = useState(false);

  const filteredBooks = books.filter((book) => {
    const matchesSearch = book.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesGenre = !fantasyOnly || book.genre === "Фентезі";

    return matchesSearch && matchesGenre;
  });

  return (
    <section className="library-section">
      <h2>Каталог книг</h2>

      <div className="library-filters">
        <input
          className="library-search"
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="🔍 Пошук книги за назвою..."
        />

        <label className="library-checkbox">
          <input
            type="checkbox"
            checked={fantasyOnly}
            onChange={(event) => setFantasyOnly(event.target.checked)}
          />
          Лише фентезі
        </label>
      </div>

      <p className="library-count">
        Знайдено книг: <strong>{filteredBooks.length}</strong>
      </p>

      {filteredBooks.length > 0 ? (
        <div className="library-grid">
          {filteredBooks.map((book) => (
            <article className="library-card" key={book.id}>
              <div className="library-icon">📖</div>
              <span className="library-genre">{book.genre}</span>
              <h3>{book.title}</h3>
              <p>Автор: {book.author}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="library-empty">
          Книг не знайдено. Спробуйте інший запит.
        </p>
      )}
    </section>
  );
}
