import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function NotFound() {
  return (
    <div className="not-found">
      <span>404</span>
      <p className="eyebrow">МАРШРУТ НЕ НАЙДЕН</p>
      <h1>
        Кажется,
        <br />
        <em>мы свернули не туда.</em>
      </h1>
      <Link to="/" className="button button-dark">
        На главную <ArrowRight size={17} />
      </Link>
    </div>
  );
}
