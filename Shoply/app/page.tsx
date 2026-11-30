
import Link from "next/link";

export default function Home() {
  return (
    <main className="home">
      <div className="home-content">
        <p className="subtitle">ЛАСКАВО ПРОСИМО ДО SHOPLY</p>

        <h1>
          Знаходь свої
          <br />
          улюблені товари
        </h1>

        <p className="description">
          Відкривай для себе цікаві товари, переглядай каталог
          та оформлюй замовлення онлайн.
        </p>

        <Link href="/catalog" className="main-button">
          Переглянути каталог
        </Link>
      </div>
    </main>
  );
}
