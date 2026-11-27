import { ArrowRight } from "lucide-react";
import { formatPrice } from "../data.js";
import { useStore } from "../store/StoreContext.jsx";

export function ItemCard({ product, index = 0 }) {
  const { notify } = useStore();
  const showCheckoutMessage = () => notify("Оформление заказа скоро появится");
  return (
    <article
      className="product-card"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div
        className="product-image-wrap"
        style={{ background: product.background || "#e7e2d9" }}
      >
        <button
          className="product-image product-click"
          onClick={showCheckoutMessage}
        >
          <img
            loading="lazy"
            src={product.image}
            alt={product.name || product.title}
          />
        </button>
        <button className="quick-add" onClick={showCheckoutMessage}>
          <span>Оформить заказ</span>
          <ArrowRight />
        </button>
      </div>
      <div className="product-info">
        <div>
          <button
            className="product-name product-click"
            onClick={showCheckoutMessage}
          >
            {product.name || product.title}
          </button>
        </div>
        <div className="price-group">
          <span className="price">{formatPrice(product.price)}</span>
        </div>
      </div>
    </article>
  );
}
