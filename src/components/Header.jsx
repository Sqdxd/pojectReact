import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, UserRound, X } from "lucide-react";
import { useStore } from "../store/StoreContext.jsx";

export function Header() {
  const { user } = useStore();
  const [menu, setMenu] = useState(false);
  return (
    <header className="header">
      <div className="header-inner">
        <button
          className="icon-btn mobile-menu"
          onClick={() => setMenu(!menu)}
          aria-label="Открыть меню"
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav className={`nav-left ${menu ? "open" : ""}`}>
          <NavLink to="/items">Каталог</NavLink>
          <NavLink to="/items/sneakers">Кроссовки</NavLink>
          <NavLink to="/items/clothing">Одежда</NavLink>
          <NavLink to="/about">О нас</NavLink>
        </nav>
        <Link className="logo" to="/">
          STRIDE
        </Link>
        <div className="nav-right">
          <Link
            className="icon-btn account-link"
            to={user ? "/cabinet" : "/login"}
            aria-label="Личный кабинет"
          >
            <UserRound />
            <span className="action-label">{user ? "Кабинет" : "Войти"}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
