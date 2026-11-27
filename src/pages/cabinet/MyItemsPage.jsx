import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus, Trash2 } from "lucide-react";
import { products } from "../../data.js";
import { api } from "../../api.js";

export function MyItemsPage() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const load = () =>
    api("/cabinet/items")
      .then((r) => setItems(r.items || []))
      .catch((e) => setError(e.message));
  useEffect(() => {
    load();
  }, []);
  const remove = async (id) => {
    if (!confirm("Удалить эту запись?")) return;
    try {
      await api(`/cabinet/items/${id}`, { method: "DELETE" });
      load();
    } catch (e) {
      setError(e.message);
    }
  };
  return (
    <>
      <p className="eyebrow">ТВОЙ ВЫБОР</p>
      <h1 className="cabinet-title">
        Мои записи<span>.</span>
      </h1>
      <Link
        className="button button-dark cabinet-add"
        to="/cabinet/items/create"
      >
        Добавить запись <Plus size={16} />
      </Link>
      {error && <p className="form-error">{error}</p>}
      {items.length ? (
        <div className="my-items">
          {items.map((p) => (
            <div className="my-item" key={p.id}>
              <img src={p.image || products[0].image} alt="" />
              <div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <span>
                  {new Date(p.created_at).toLocaleDateString("ru-RU")}
                </span>
              </div>
              <Link to={`/cabinet/items/edit/${p.id}`} className="text-link">
                Изменить
              </Link>
              <button
                className="icon-btn delete-btn"
                onClick={() => remove(p.id)}
                aria-label="Удалить"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-cabinet">
          <p>Записей пока нет.</p>
          <Link className="text-link" to="/cabinet/items/create">
            Добавь первую <ArrowRight size={15} />
          </Link>
        </div>
      )}
    </>
  );
}
