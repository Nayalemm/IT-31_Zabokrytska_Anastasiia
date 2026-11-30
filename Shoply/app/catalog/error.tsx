
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="catalog error-page">
      <p className="subtitle">SHOPLY BEAUTY</p>
      <h1>Щось пішло не так</h1>
      <p>Не вдалося завантажити товари.</p>

      <button className="retry-button" onClick={() => reset()}>
        Спробувати ще раз
      </button>
    </main>
  );
}
