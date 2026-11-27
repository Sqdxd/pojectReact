import { NavLink, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { api } from "../api.js";
import { useStore } from "../store/StoreContext.jsx";
import { isAdmin } from "../models/User.js";

export function CabinetLayout({ children }) {
  const { user, setUser, notify } = useStore();
  const navigate = useNavigate();
  const logout = async () => {
    try {
      await api("/auth/logout", { method: "POST", body: "{}" });
    } catch {}
    setUser(null);
    navigate("/");
    notify("Вы вышли из аккаунта");
  };
  return (
    <div className="cabinet page-shell">
      <aside className="cabinet-side">
        <p className="eyebrow">ЛИЧНЫЙ КАБИНЕТ</p>
        <h2>
          Привет,
          <br />
          <em>{user?.name?.split(" ")[0] || "друг"}.</em>
        </h2>
        <nav>
          <NavLink end to="/cabinet">
            Обзор
          </NavLink>
          <NavLink to="/cabinet/items">Мои записи</NavLink>
          <NavLink to="/cabinet/items/create">Добавить запись</NavLink>
          <NavLink to="/cabinet/profile">Профиль</NavLink>
          <NavLink to="/cabinet/change-password">Смена пароля</NavLink>
          {isAdmin(user) && (
            <NavLink to="/cabinet/admin">Управление товарами</NavLink>
          )}
          <button onClick={logout}>
            Выйти из аккаунта <ArrowRight size={15} />
          </button>
        </nav>
      </aside>
      <div className="cabinet-content">{children}</div>
    </div>
  );
}
