import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useStore } from "../store/StoreContext.jsx";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const { notify } = useStore();
  return (
    <form
      className="newsletter-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (!email.includes("@"))
          return notify("Проверьте адрес электронной почты");
        notify("Спасибо! Скоро будем на связи.");
        setEmail("");
      }}
    >
      <input
        type="email"
        required
        placeholder="Твой email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button aria-label="Подписаться">
        <ArrowRight />
      </button>
    </form>
  );
}
