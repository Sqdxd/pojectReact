import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { api } from "../../api.js";
import { useStore } from "../../store/StoreContext.jsx";
import { FormField } from "../../components/FormField.jsx";
import { emptyProfileForm } from "../../models/ProfileForm.js";

export function ProfilePage() {
  const { user, setUser, notify } = useStore();
  const [form, setForm] = useState({
    ...emptyProfileForm,
    name: user?.name || "",
    email: user?.email || "",
  });
  const [error, setError] = useState("");
  useEffect(
    () => setForm({ name: user?.name || "", email: user?.email || "" }),
    [user],
  );
  const submit = async (e) => {
    e.preventDefault();
    try {
      const r = await api("/cabinet/profile", {
        method: "PUT",
        body: JSON.stringify(form),
      });
      setUser(r.user);
      notify("Профиль обновлён");
    } catch (e) {
      setError(e.message);
    }
  };
  return (
    <>
      <p className="eyebrow">ТВОИ ДАННЫЕ</p>
      <h1 className="cabinet-title">
        Профиль<span>.</span>
      </h1>
      <form className="cabinet-form" onSubmit={submit}>
        <FormField
          label="Имя"
          value={form.name}
          onChange={(v) => setForm({ ...form, name: v })}
          required
          minLength="2"
        />
        <FormField
          label="Email"
          type="email"
          value={form.email}
          onChange={(v) => setForm({ ...form, email: v })}
          required
        />
        <label className="field">
          <span>Дата регистрации</span>
          <input
            readOnly
            value={
              user?.created_at
                ? new Date(user.created_at).toLocaleDateString("ru-RU")
                : "—"
            }
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="button button-dark">
          Сохранить изменения <ArrowRight size={17} />
        </button>
      </form>
    </>
  );
}
