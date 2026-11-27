// Приводит товары из базы к единому виду с демо-товарами.
import { products } from "../data.js";

export function toProduct(product) {
  const isDemoProduct = products.some(
    (item) => String(item.id) === String(product.id),
  );
  return {
    ...product,
    title: product.name,
    id: String(product.id),
    ...(!isDemoProduct && {
      image: product.image || products[0].image,
      background: "#e7e2d9",
      category: "Мой выбор",
      color: "В наличии",
    }),
  };
}
