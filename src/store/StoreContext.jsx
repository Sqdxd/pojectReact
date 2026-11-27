// Общее состояние: пользователь и короткие уведомления на экране.
import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api.js";

const StoreContext = createContext(null);

export function useStore() {
  return useContext(StoreContext);
}

export function StoreProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [toast, setToast] = useState("");

  useEffect(() => {
    api("/auth/me")
      .then((result) => setUser(result.user))
      .catch(() => setUser(null))
      .finally(() => setAuthLoading(false));
  }, []);

  function notify(message) {
    setToast(message);
    setTimeout(() => setToast(""), 2400);
  }

  const store = {
    user,
    setUser,
    authLoading,
    toast,
    notify,
  };
  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
}
