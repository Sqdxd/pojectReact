import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { api } from "../api.js";
import { useStore } from "../store/StoreContext.jsx";
import { FormField } from "../components/FormField.jsx";
import { emptyContactForm } from "../models/ContactForm.js";

export function ContactsPage() {
  const { notify } = useStore();
  const [form, setForm] = useState({ ...emptyContactForm });
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api("/contact", { method: "POST", body: JSON.stringify(form) });
      notify("Сообщение отправлено. Спасибо!");
      setForm({ ...emptyContactForm });
    } catch (err) {
      notify(err.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="contact-page page-shell">
      <div className="contact-intro">
        <p className="eyebrow">МЫ НА СВЯЗИ</p>
        <h1>
          Давай
          <br />
          <em>поговорим.</em>
        </h1>
        <p>
          Есть вопрос про заказ, размер или доставку? Напиши нам — ответим в
          течение рабочего дня.
        </p>
        <div className="contact-details">
          <div>
            <span>EMAIL</span>
            <a href="mailto:hello@stride.store">hello@stride.store</a>
          </div>
          <div>
            <span>ВРЕМЯ ОТВЕТА</span>
            <p>Пн–Пт · 10:00–19:00</p>
          </div>
        </div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <FormField
          label="Как тебя зовут"
          value={form.name}
          onChange={(v) => setForm({ ...form, name: v })}
          required
        />
        <FormField
          label="Твой email"
          type="email"
          value={form.email}
          onChange={(v) => setForm({ ...form, email: v })}
          required
        />
        <label className="field">
          <span>Чем поможем?</span>
          <textarea
            rows="4"
            required
            minLength="5"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </label>
        <button className="button button-dark" disabled={busy}>
          {busy ? "Отправляем…" : "Отправить сообщение"}{" "}
          <ArrowRight size={17} />
        </button>
      </form>
    </div>
  );
}
