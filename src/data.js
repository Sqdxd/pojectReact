const unsplash = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

export const products = [
  {
    id: "air-01",
    name: "Air Motion 90",
    category: "Кроссовки",
    tag: "БЕСТСЕЛЛЕР",
    price: 12990,
    oldPrice: 15990,
    color: "Серый / коралловый",
    image: unsplash("photo-1542291026-7eec264c27ff"),
    background: "#e7e2d9",
    description:
      "Универсальная пара с амортизацией на каждый день. Воздушная сетка, цепкая подошва и характерный силуэт.",
  },
  {
    id: "run-02",
    name: "Pace Runner",
    category: "Кроссовки",
    tag: "НОВИНКА",
    price: 14990,
    color: "Графит",
    image: unsplash("photo-1552346154-21d32810aba3"),
    background: "#dfdfe0",
    description:
      "Лёгкие кроссовки для пробежек и длинных прогулок. Мягкая посадка и упругая подошва.",
  },
  {
    id: "court-03",
    name: "Court Classic",
    category: "Кроссовки",
    tag: "",
    price: 10990,
    color: "Молочный / зелёный",
    image: unsplash("photo-1600185365483-26d7a4cc7519"),
    background: "#e8e4dd",
    description:
      "Чистый ретро-силуэт, который подходит ко всему. Натуральные материалы и мягкий кант.",
  },
  {
    id: "club-04",
    name: "Club Hoodie",
    category: "Одежда",
    tag: "НОВИНКА",
    price: 7990,
    color: "Тёплый серый",
    image: unsplash("photo-1556821840-3a63f95609a7"),
    background: "#dcd9d3",
    description:
      "Свободное худи из плотного хлопка для прохладных дней и спокойных выходных.",
  },
  {
    id: "daily-05",
    name: "Everyday Tee",
    category: "Одежда",
    tag: "",
    price: 3490,
    color: "Белый",
    image: unsplash("photo-1521572163474-6864f9cf17ab"),
    background: "#e5e2db",
    description:
      "Футболка из мягкого хлопка с лаконичной посадкой. Базовая вещь в гардеробе.",
  },
  {
    id: "track-06",
    name: "Track Jacket",
    category: "Одежда",
    tag: "",
    price: 8990,
    color: "Оливковый",
    image: unsplash("photo-1551028719-00167b16eac5"),
    background: "#d9ddd5",
    description:
      "Лёгкая куртка на каждый день: удобный крой и детали в спортивном стиле.",
  },
  {
    id: "street-07",
    name: "Street Low",
    category: "Кроссовки",
    tag: "",
    price: 11990,
    color: "Белый / песочный",
    image: unsplash("photo-1495555961986-6d4c1ecb7be3"),
    background: "#e3dfd7",
    description:
      "Спокойная цветовая палитра и комфорт на каждый день. Легко сочетается с базовым гардеробом.",
  },
];

export const formatPrice = (n) =>
  new Intl.NumberFormat("ru-RU").format(Number(n)) + " ₽";
