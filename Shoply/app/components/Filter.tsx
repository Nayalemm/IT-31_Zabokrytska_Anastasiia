
"use client";

import { useState } from "react";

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

interface FilterProps {
  products: Product[];
}

const translations: Record<string, string> = {
  "Essence Mascara Lash Princess": "Туш для вій Lash Princess",
  "Eyeshadow Palette with Mirror": "Палетка тіней для повік",
  "Powder Canister": "Розсипчаста пудра",
  "Red Lipstick": "Червона помада",
  "Red Nail Polish": "Червоний лак для нігтів",
};

const categoryNames: Record<string, string> = {
  beauty: "Декоративна косметика",
  "skin-care": "Догляд за шкірою",
  fragrances: "Парфумерія",
};

function getDescription(category: string) {
  if (category === "skin-care") {
    return "Засіб для щоденного догляду за шкірою. Допомагає підтримувати її м'якість, гладкість та доглянутий вигляд.";
  }

  if (category === "fragrances") {
    return "Парфумерний продукт для створення особливого настрою та завершення твого образу.";
  }

  return "Косметичний засіб для створення красивого макіяжу та підкреслення твоєї індивідуальності.";
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("uk-UA", {
    style: "currency",
    currency: "UAH",
    maximumFractionDigits: 0,
  }).format(price * 40);
}

export default function Filter({ products }: FilterProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filteredProducts = products.filter((product) => {
    const title = translations[product.title] || product.title;
    const description = getDescription(product.category);

    const matchesSearch =
      title.toLowerCase().includes(search.toLowerCase()) ||
      description.toLowerCase().includes(search.toLowerCase()) ||
      (product.brand || "").toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="beauty-shop">
      <div className="catalog-controls">
        <input
          className="search-input"
          type="text"
          placeholder="Пошук косметики та брендів..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="category-filters">
          <button
            className={category === "all" ? "active" : ""}
            onClick={() => setCategory("all")}
          >
            Усі товари
          </button>

          <button
            className={category === "beauty" ? "active" : ""}
            onClick={() => setCategory("beauty")}
          >
            Макіяж
          </button>

          <button
            className={category === "skin-care" ? "active" : ""}
            onClick={() => setCategory("skin-care")}
          >
            Догляд
          </button>

          <button
            className={category === "fragrances" ? "active" : ""}
            onClick={() => setCategory("fragrances")}
          >
            Парфумерія
          </button>
        </div>
      </div>

      <p className="products-count">
        Знайдено товарів: {filteredProducts.length}
      </p>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img
                  src={product.images?.[0] || product.thumbnail}
                  alt={translations[product.title] || product.title}
                />
              </div>

              <div className="product-info">
                <p className="product-category">
                  {categoryNames[product.category] || "Косметика"}
                </p>

                <h2>
                  {translations[product.title] || product.title}
                </h2>

                <p className="product-brand">
                  {product.brand || "Shoply Beauty"}
                </p>

                <p className="product-description">
                  {getDescription(product.category)}
                </p>

                <p className="product-price">
                  {formatPrice(product.price)}
                </p>
              </div>
            </article>
          ))
        ) : (
          <p className="empty-message">
            На жаль, товарів не знайдено
          </p>
        )}
      </div>
    </section>
  );
}
