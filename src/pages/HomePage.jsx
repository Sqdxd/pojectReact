import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { products } from "../data.js";
import { api } from "../api.js";
import { toProduct } from "../utils/products.js";
import { ItemCard } from "../components/ItemCard.jsx";
import { SectionHeading } from "../components/SectionHeading.jsx";
import { NewsletterForm } from "../components/NewsletterForm.jsx";

export function HomePage() {
  const [remote, setRemote] = useState([]);
  useEffect(() => {
    api("/items?limit=5")
      .then((r) => setRemote((r.items || []).map(toProduct)))
      .catch(() => {});
  }, []);
  const featured = [
    ...remote.filter(
      (p) => !products.some((seed) => String(seed.id) === String(p.id)),
    ),
    ...products,
  ].slice(0, 4);
  return (
    <>
      <section className="hero">
        <img
          className="hero-bg"
          src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1900&q=90"
          alt="Кроссовки крупным планом"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="hero-kicker">
            <Sparkles size={15} /> НОВЫЙ СЕЗОН 2026
          </span>
          <h1>
            Двигайся
            <br />
            <span>по-своему.</span>
          </h1>
          <p>
            Кроссовки и одежда для тех,
            <br className="desktop-break" /> кто выбирает свой ритм.
          </p>
          <Link to="/items" className="button button-light">
            Смотреть коллекцию <ArrowRight size={18} />
          </Link>
        </div>
        <div className="hero-bottom">
          <span>Коллекция 01 / 26</span>
          <a href="#new" className="scroll-cue">
            ЛИСТАЙ ВНИЗ <ArrowDown size={14} />
          </a>
          <span>Москва · Онлайн</span>
        </div>
        <div className="hero-vertical">
          ДВИЖЕНИЕ НАЧИНАЕТСЯ ЗДЕСЬ — STRIDE / 001
        </div>
      </section>
      <section className="benefits">
        <div>
          <span>01</span>
          <p>
            Продуманный комфорт
            <br />
            на каждый день
          </p>
        </div>
        <div>
          <span>02</span>
          <p>
            Доставка по всей России
            <br />
            от 2 дней
          </p>
        </div>
        <div>
          <span>03</span>
          <p>
            Бесплатный обмен
            <br />в течение 14 дней
          </p>
        </div>
        <div>
          <span>04</span>
          <p>
            Выбирай то, что
            <br />
            двигает тебя
          </p>
        </div>
      </section>
      <section className="section product-section" id="new">
        <SectionHeading
          eyebrow="СЕЙЧАС В STRIDE"
          title="Избранное сезона"
          link="Весь каталог"
        />
        <div className="product-grid">
          {featured.map((p, i) => (
            <ItemCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>
      <section className="newsletter">
        <span className="eyebrow">ЗАПИСКИ В ДВИЖЕНИИ</span>
        <h2>
          Будь на <em>связи.</em>
        </h2>
        <p>Новые коллекции, идеи и немного энергии — раз в пару недель.</p>
        <NewsletterForm />
      </section>
    </>
  );
}
