const products = [
  { id: 1, name: "Смартфон", description: "Сучасний смартфон для щоденного використання" },
  { id: 2, name: "Ноутбук", description: "Техніка для навчання та роботи" },
];

export default function CatalogPage() {
  return (
    <div>
      <p>Обери техніку для себе.</p>

      <div className="card-list">
        {products.map((product) => (
          <article className="card" key={product.id}>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}