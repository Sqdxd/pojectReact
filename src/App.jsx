// Главный файл приложения: здесь URL связываются со страницами.
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { StoreProvider, useStore } from "./store/StoreContext.jsx";
import { Layout } from "./components/Layout.jsx";
import { PrivateRoute } from "./components/PrivateRoute.jsx";
import { CabinetLayout } from "./components/CabinetLayout.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { AboutPage } from "./pages/AboutPage.jsx";
import { ItemsPage } from "./pages/ItemsPage.jsx";
import { ContactsPage } from "./pages/ContactsPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import { NotFound } from "./pages/NotFound.jsx";
import { CabinetPage } from "./pages/cabinet/CabinetPage.jsx";
import { MyItemsPage } from "./pages/cabinet/MyItemsPage.jsx";
import {
  CreateItemPage,
  EditItemPage,
} from "./pages/cabinet/CabinetItemForm.jsx";
import { ProfilePage } from "./pages/cabinet/ProfilePage.jsx";
import { ChangePasswordPage } from "./pages/cabinet/ChangePasswordPage.jsx";
import { AdminPage } from "./pages/AdminPage.jsx";
import { AdminItemForm } from "./pages/AdminItemForm.jsx";

function ProtectedPage({ children, admin = false }) {
  return (
    <PrivateRoute admin={admin}>
      <CabinetLayout>{children}</CabinetLayout>
    </PrivateRoute>
  );
}

function AppRoutes() {
  const { toast } = useStore();

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/items" element={<ItemsPage />} />
        <Route path="/items/sneakers" element={<ItemsPage routeCategory="Кроссовки" />} />
        <Route path="/items/clothing" element={<ItemsPage routeCategory="Одежда" />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/cabinet" element={<ProtectedPage><CabinetPage /></ProtectedPage>} />
        <Route path="/cabinet/items" element={<ProtectedPage><MyItemsPage /></ProtectedPage>} />
        <Route path="/cabinet/items/create" element={<ProtectedPage><CreateItemPage /></ProtectedPage>} />
        <Route path="/cabinet/items/edit/:id" element={<ProtectedPage><EditItemPage /></ProtectedPage>} />
        <Route path="/cabinet/profile" element={<ProtectedPage><ProfilePage /></ProtectedPage>} />
        <Route path="/cabinet/change-password" element={<ProtectedPage><ChangePasswordPage /></ProtectedPage>} />
        <Route path="/cabinet/admin" element={<ProtectedPage admin><AdminPage /></ProtectedPage>} />
        <Route path="/cabinet/admin/create" element={<ProtectedPage admin><AdminItemForm /></ProtectedPage>} />
        <Route path="/cabinet/admin/edit/:id" element={<ProtectedPage admin><AdminItemForm edit /></ProtectedPage>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <div className={`toast ${toast ? "shown" : ""}`}>{toast}</div>
    </Layout>
  );
}

export default function App() {
  return <BrowserRouter><StoreProvider><AppRoutes /></StoreProvider></BrowserRouter>;
}