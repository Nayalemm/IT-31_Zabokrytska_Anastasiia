const laptops = [
  { id: 1, name: "Laptop Air", description: "Легкий ноутбук для навчання та роботи" },
  { id: 2, name: "Laptop Pro", description: "Потужний ноутбук для складних завдань" },
];

export default function LaptopsPage() {
  return (
    <div>
      <p>Ноутбуки для навчання, роботи та творчості.</p>

      <div className="card-list">
        {laptops.map((laptop) => (
          <article className="card" key={laptop.id}>
            <h2>{laptop.name}</h2>
            <p>{laptop.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}