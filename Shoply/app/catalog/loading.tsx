
export default function Loading() {
  return (
    <main className="catalog">
      <div className="catalog-heading">
        <p className="subtitle">SHOPLY BEAUTY</p>
        <h1>Завантажуємо косметику...</h1>
        <p>Зачекай декілька секунд</p>
      </div>

      <div className="loading-message">
        <div className="loader"></div>
        <p>Завантаження товарів</p>
      </div>
    </main>
  );
}
