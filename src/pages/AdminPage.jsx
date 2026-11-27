import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Trash2 } from "lucide-react";
import { products, formatPrice } from "../data.js";
import { api } from "../api.js";

export function AdminPage() {
  const [items, setItems] = useState([]);
  const load = () =>
    api("/admin/items")
      .then((r) => setItems(r.items || []))
      .catch(() => {});
  useEffect(() => {
    load();
  }, []);
  const remove = async (id) => {
    if (confirm("Удалить товар?")) {
      await api(`/admin/items/${id}`, { method: "DELETE" });
      load();
    }
  };
  return (
    <>
      <p className="eyebrow">АДМИНИСТРИРОВАНИЕ</p>
      <h1 className="cabinet-title">
        Товары<span>.</span>
      </h1>
      <Link
        className="button button-dark cabinet-add"
        to="/cabinet/admin/create"
      >
        Добавить товар <Plus size={16} />
      </Link>
      <div className="my-items">
        {items.map((p) => (
          <div className="my-item" key={p.id}>
            <img src={p.image || products[0].image} alt="" />
            <div>
              <h3>{p.title}</h3>
              <p>
                {p.category} · {formatPrice(p.price)}
              </p>
              <span>Автор записи: {p.user_name || `#${p.user_id}`}</span>
            </div>
            <Link className="text-link" to={`/cabinet/admin/edit/${p.id}`}>
              Изменить
            </Link>
            <button
              className="icon-btn delete-btn"
              onClick={() => remove(p.id)}
            >
              <Trash2 size={17} />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
