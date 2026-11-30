import Link from "next/link";

export default function Home() {
  return (
    <main className="home">
      <p className="eyebrow">ТЕХНІКА ДЛЯ ТВОГО ЖИТТЯ</p>
      <h1>Магазин техніки</h1>
      <p className="intro">
        Обирай техніку для роботи, навчання та відпочинку.
      </p>

      <Link href="/catalog" className="main-button">
        Перейти до каталогу
      </Link>
    </main>
  );
}