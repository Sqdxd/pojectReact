import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { api } from "../api.js";
import { useStore } from "../store/StoreContext.jsx";
import { FormField } from "../components/FormField.jsx";
import { emptyItemForm } from "../models/ItemForm.js";

export function AdminItemForm({ edit = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notify } = useStore();
  const [form, setForm] = useState({ ...emptyItemForm });
  const [error, setError] = useState("");
  useEffect(() => {
    if (edit)
      api(`/admin/items/${id}`)
        .then((r) => setForm({ ...emptyItemForm, ...r.item }))
        .catch((e) => setError(e.message));
  }, [edit, id]);
  const submit = async (e) => {
    e.preventDefault();
    try {
      await api(edit ? `/admin/items/${id}` : "/admin/items", {
        method: edit ? "PUT" : "POST",
        body: JSON.stringify(form),
      });
      notify("Товар сохранён");
      navigate("/cabinet/admin");
    } catch (e) {
      setError(e.message);
    }
  };
  return (
    <>
      <p className="eyebrow">УПРАВЛЕНИЕ МАГАЗИНОМ</p>
      <h1 className="cabinet-title">
        {edit ? "Изменить товар" : "Новый товар"}
        <span>.</span>
      </h1>
      <form className="cabinet-form" onSubmit={submit}>
        <FormField
          label="Название"
          value={form.title}
          onChange={(v) => setForm({ ...form, title: v })}
          required
          minLength="2"
        />
        <FormField
          label="Цена, ₽"
          type="number"
          value={form.price}
          onChange={(v) => setForm({ ...form, price: v })}
          required
        />
        <label className="field">
          <span>Категория</span>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option>Кроссовки</option>
            <option>Одежда</option>
          </select>
        </label>
        <label className="field">
          <span>Описание</span>
          <textarea
            rows="4"
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </label>
        <FormField
          label="Ссылка на изображение"
          value={form.image}
          onChange={(v) => setForm({ ...form, image: v })}
        />
        {error && <p className="form-error">{error}</p>}
        <button className="button button-dark">
          Сохранить товар <ArrowRight size={16} />
        </button>
      </form>
    </>
  );
}
