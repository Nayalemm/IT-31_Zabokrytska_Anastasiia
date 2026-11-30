
import Filter from "../components/Filter";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  images: string[];
  category: string;
  brand: string;
}

async function getProducts(): Promise<Product[]> {
  const response = await fetch(
    "https://dummyjson.com/products?limit=0",
    {
      next: { revalidate: 60 },
    }
  );

  if (!response.ok) {
    throw new Error("Не вдалося завантажити товари");
  }

  const data = await response.json();

  return data.products.filter((product: Product) =>
    ["beauty", "skin-care", "fragrances"].includes(product.category)
  );
}

export default async function CatalogPage() {
  const products = await getProducts();

  return (
    <main className="catalog">
      <div className="catalog-heading">
        <p className="subtitle">SHOPLY BEAUTY</p>
        <h1>Краса починається з тебе</h1>
        <p>Відкривай світ косметики та догляду</p>
      </div>

      <Filter products={products} />
    </main>
  );
}
