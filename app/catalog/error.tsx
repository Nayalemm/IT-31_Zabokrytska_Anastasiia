"use client";

export default function CatalogError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="card">
      <h2>Сталася помилка</h2>
      <p>Не вдалося завантажити товари.</p>
      <button className="main-button" onClick={() => reset()}>
        Спробувати ще раз
      </button>
    </div>
  );
}