import { Header } from "./Header.jsx";
import { Footer } from "./Footer.jsx";

export function Layout({ children }) {
  return (
    <div className="site-layout">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
