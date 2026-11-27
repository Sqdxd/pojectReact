import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function AboutPage() {
  return (
    <section className="about-brief">
      <p className="eyebrow">О НАС</p>
      <h1>
        STRIDE — магазин
        <br />
        кроссовок и одежды.
      </h1>
      <p>
        Собираем удобные вещи для города, прогулок и движения в своём темпе.
        Выбирай то, что подходит именно тебе.
      </p>
      <Link className="button button-dark" to="/items">
        Перейти в каталог <ArrowRight size={17} />
      </Link>
    </section>
  );
}
