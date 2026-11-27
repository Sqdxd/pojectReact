import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { products } from "../data.js";
import { api } from "../api.js";
import { toProduct } from "../utils/products.js";
import { ItemCard } from "../components/ItemCard.jsx";

export function ItemsPage({ routeCategory = "" }) {
  const location = useLocation();
  const navigate = useNavigate();
  const initial =
    routeCategory ||
    new URLSearchParams(location.search).get("category") ||
    "Все товары";
  const [category, setCategory] = useState(initial);
  const [remote, setRemote] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const selected =
      routeCategory ||
      new URLSearchParams(location.search).get("category") ||
      "Все товары";
    setCategory(selected);
  }, [location.search, routeCategory]);
  useEffect(() => {
    api("/items")
      .then((r) => setRemote(r.items || []))
      .catch(() => setRemote([]))
      .finally(() => setLoading(false));
  }, []);
  const list = [
    ...products,
    ...remote
      .map(toProduct)
      .filter((p) => !products.some((x) => String(x.id) === String(p.id))),
  ].filter((p) => category === "Все товары" || p.category === category);
  return (
    <div className="page-shell">
      <div className="page-title-row">
        <div>
          <h1>Каталог</h1>
        </div>
      </div>
      <div className="catalog-toolbar">
        <div className="filter-tabs">
          {["Все товары", "Кроссовки", "Одежда"].map((c) => (
            <button
              onClick={() => {
                setCategory(c);
                navigate(
                  c === "Все товары"
                    ? "/items"
                    : c === "Кроссовки"
                      ? "/items/sneakers"
                      : "/items/clothing",
                );
              }}
              className={category === c ? "active" : ""}
              key={c}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      {loading && (
        <div className="api-status">
          <span className="status-dot" />
          Подключаем каталог магазина…
        </div>
      )}
      <div className="product-grid catalog-grid">
        {list.map((p, i) => (
          <ItemCard key={p.id} product={p} index={i} />
        ))}
      </div>
      {!list.length && (
        <div className="empty-state">
          <p>Каталог пока пуст.</p>
        </div>
      )}
    </div>
  );
}
