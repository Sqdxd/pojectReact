import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { api } from "../../api.js";
import { useStore } from "../../store/StoreContext.jsx";
import { toProduct } from "../../utils/products.js";
import { ItemCard } from "../../components/ItemCard.jsx";

export function CabinetPage() {
  const { user } = useStore();
  const [summary, setSummary] = useState({ count: 0, items: [] });
  useEffect(() => {
    api("/cabinet/summary")
      .then(setSummary)
      .catch(() => {});
  }, []);
  return (
    <>
      <p className="eyebrow">ТВОЁ ПРОСТРАНСТВО</p>
      <h1 className="cabinet-title">
        Рады видеть, {user?.name?.split(" ")[0]}.
      </h1>
      <p className="muted">Пусть каждый день будет в движении.</p>
      <div className="summary-cards">
        <div>
          <span>МОИ ЗАПИСИ</span>
          <strong>{summary.count ?? summary.total ?? 0}</strong>
          <p>товаров в твоей коллекции</p>
        </div>
        <div>
          <span>ВАША РОЛЬ</span>
          <strong>{user?.role === "admin" ? "Админ" : "Покупатель"}</strong>
          <p>уровень доступа в магазине</p>
        </div>
      </div>
      <div className="cabinet-heading">
        <h2>Последние записи</h2>
        <Link className="text-link" to="/cabinet/items">
          Все записи <ArrowRight size={15} />
        </Link>
      </div>
      {summary.items?.length ? (
        <div className="product-grid mini-grid">
          {summary.items.slice(0, 2).map((p, i) => (
            <ItemCard key={p.id} product={toProduct(p)} index={i} />
          ))}
        </div>
      ) : (
        <div className="empty-cabinet">
          <p>Твоя коллекция пока пуста.</p>
          <Link className="button button-dark" to="/cabinet/items/create">
            Добавить первую запись <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </>
  );
}
