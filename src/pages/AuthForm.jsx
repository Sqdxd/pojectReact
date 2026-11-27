import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { api } from "../api.js";
import { useStore } from "../store/StoreContext.jsx";
import { FormField } from "../components/FormField.jsx";
import { emptyLoginForm } from "../models/LoginForm.js";
import { emptyRegisterForm } from "../models/RegisterForm.js";

export function AuthForm({ mode }) {
  const register = mode === "register";
  const [form, setForm] = useState(
    register ? { ...emptyRegisterForm } : { ...emptyLoginForm },
  );
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { setUser, notify } = useStore();
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6)
      return setError("Пароль должен содержать минимум 6 символов.");
    if (register && form.password !== form.confirm)
      return setError("Пароли не совпадают.");
    setBusy(true);
    try {
      const result = await api(register ? "/auth/register" : "/auth/login", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setUser(result.user);
      notify(
        register ? "Аккаунт создан. Добро пожаловать!" : "С возвращением!",
      );
      navigate("/cabinet");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="auth-page">
      <div className="auth-visual">
        <img
          src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=85"
          alt="Кроссовки STRIDE"
        />
        <span>STRIDE / MOVE AT YOUR PACE</span>
      </div>
      <div className="auth-panel">
        <p className="eyebrow">
          {register ? "СВОЙ РИТМ НАЧИНАЕТСЯ ЗДЕСЬ" : "РАДЫ ТЕБЯ ВИДЕТЬ СНОВА"}
        </p>
        <h1>
          {register ? "Создать аккаунт" : "С возвращением"}
          <span>.</span>
        </h1>
        <p className="auth-subtitle">
          {register
            ? "Сохраняй понравившееся и следи за своими заказами."
            : "Войди, чтобы продолжить."}
        </p>
        <form onSubmit={submit}>
          {register && (
            <FormField
              label="Имя"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
              required
              minLength="2"
            />
          )}
          <FormField
            label="Email"
            type="email"
            value={form.email}
            onChange={(v) => setForm({ ...form, email: v })}
            required
          />
          <FormField
            label="Пароль"
            type="password"
            value={form.password}
            onChange={(v) => setForm({ ...form, password: v })}
            required
            minLength="6"
          />
          {register && (
            <FormField
              label="Повтори пароль"
              type="password"
              value={form.confirm}
              onChange={(v) => setForm({ ...form, confirm: v })}
              required
              minLength="6"
            />
          )}
          {error && <p className="form-error">{error}</p>}
          <button className="button button-dark auth-submit" disabled={busy}>
            {busy ? "Подожди…" : register ? "Создать аккаунт" : "Войти"}{" "}
            <ArrowRight size={17} />
          </button>
        </form>
        <p className="auth-switch">
          {register ? "Уже есть аккаунт?" : "Впервые в STRIDE?"}{" "}
          <Link to={register ? "/login" : "/register"}>
            {register ? "Войти" : "Создать аккаунт"}
          </Link>
        </p>
      </div>
    </div>
  );
}
