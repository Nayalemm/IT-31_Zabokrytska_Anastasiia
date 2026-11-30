
import InteractiveList from "./InteractiveList";

const books = [
  {
    id: 1,
    title: "Гаррі Поттер і філософський камінь",
    author: "Дж. К. Ролінґ",
    genre: "Фентезі",
  },
  {
    id: 2,
    title: "Володар перснів",
    author: "Дж. Р. Р. Толкін",
    genre: "Фентезі",
  },
  {
    id: 3,
    title: "1984",
    author: "Джордж Орвелл",
    genre: "Антиутопія",
  },
  {
    id: 4,
    title: "Маленький принц",
    author: "Антуан де Сент-Екзюпері",
    genre: "Казка",
  },
  {
    id: 5,
    title: "Дюна",
    author: "Френк Герберт",
    genre: "Наукова фантастика",
  },
  {
    id: 6,
    title: "Хроніки Нарнії",
    author: "К. С. Льюїс",
    genre: "Фентезі",
  },
];

export default function PracticePage() {
  return (
    <main className="library-page">
      <header className="library-header">
        <h1>📚 Електронна бібліотека</h1>
        <p>Твоя особиста колекція улюблених книг</p>
        <p>Усього книг у бібліотеці: {books.length}</p>
      </header>

      <InteractiveList books={books} />
    </main>
  );
}
