import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { api } from "../../api.js";
import { useStore } from "../../store/StoreContext.jsx";
import { FormField } from "../../components/FormField.jsx";
import { emptyCabinetItem } from "../../models/Item.js";

export function CabinetItemForm({ edit = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notify } = useStore();
  const [form, setForm] = useState({ ...emptyCabinetItem });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (edit)
      api(`/cabinet/items/${id}`)
        .then((r) =>
          setForm({ title: r.item.title, description: r.item.description }),
        )
        .catch((e) => setError(e.message));
  }, [edit, id]);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api(edit ? `/cabinet/items/${id}` : "/cabinet/items", {
        method: edit ? "PUT" : "POST",
        body: JSON.stringify(form),
      });
      notify(edit ? "Запись обновлена" : "Запись добавлена");
      navigate("/cabinet/items");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <p className="eyebrow">{edit ? "ИЗМЕНИТЬ" : "НОВАЯ ЗАПИСЬ"}</p>
      <h1 className="cabinet-title">
        {edit ? "Редактировать" : "Добавить запись"}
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
        <label className="field">
          <span>Описание</span>
          <textarea
            rows="6"
            required
            minLength="5"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="button button-dark" disabled={busy}>
          {busy ? "Сохраняем…" : "Сохранить"} <ArrowRight size={17} />
        </button>
      </form>
    </>
  );
}
export function CreateItemPage() { return <CabinetItemForm />; }
export function EditItemPage() { return <CabinetItemForm edit />; }
