const smartphones = [
  { id: 1, name: "Smartphone X", description: "Яскравий дисплей і швидка робота" },
  { id: 2, name: "Smartphone Pro", description: "Потужна камера та великий обсяг пам’яті" },
];

export default async function CatalogPage() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return (
    <div>
      <p>Смартфони для роботи, навчання та відпочинку.</p>

      <div className="card-list">
        {smartphones.map((phone) => (
          <article className="card" key={phone.id}>
            <h2>{phone.name}</h2>
            <p>{phone.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}