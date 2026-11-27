import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { api } from "../../api.js";
import { useStore } from "../../store/StoreContext.jsx";
import { FormField } from "../../components/FormField.jsx";
import { emptyPasswordForm } from "../../models/PasswordForm.js";

export function ChangePasswordPage() {
  const { notify } = useStore();
  const [form, setForm] = useState({ ...emptyPasswordForm });
  const [error, setError] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6)
      return setError("Пароль должен содержать минимум 6 символов.");
    if (form.password !== form.confirm) return setError("Пароли не совпадают.");
    try {
      await api("/cabinet/change-password", {
        method: "PUT",
        body: JSON.stringify(form),
      });
      setForm({ ...emptyPasswordForm });
      setError("");
      notify("Пароль успешно изменён");
    } catch (e) {
      setError(e.message);
    }
  };
  return (
    <>
      <p className="eyebrow">БЕЗОПАСНОСТЬ</p>
      <h1 className="cabinet-title">
        Смена пароля<span>.</span>
      </h1>
      <form className="cabinet-form" onSubmit={submit}>
        <FormField
          label="Текущий пароль"
          type="password"
          value={form.current_password}
          onChange={(v) => setForm({ ...form, current_password: v })}
          required
        />
        <FormField
          label="Новый пароль"
          type="password"
          value={form.password}
          onChange={(v) => setForm({ ...form, password: v })}
          required
          minLength="6"
        />
        <FormField
          label="Повтори новый пароль"
          type="password"
          value={form.confirm}
          onChange={(v) => setForm({ ...form, confirm: v })}
          required
          minLength="6"
        />
        {error && <p className="form-error">{error}</p>}
        <button className="button button-dark">
          Изменить пароль <ArrowRight size={17} />
        </button>
      </form>
    </>
  );
}
