import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <Link className="logo" to="/">
          STRIDE
        </Link>
        <div className="footer-links">
          <Link to="/items">Каталог</Link>
          <Link to="/contacts">Контакты</Link>
          <Link to="/about">О нас</Link>
          <Link to="/cabinet">Личный кабинет</Link>
        </div>
      </div>
    </footer>
  );
}
