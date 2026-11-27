// В обычном dev-режиме запросы идут через прокси Vite.
// Для XAMPP укажи VITE_API_BASE=http://localhost/api в .env.local.
export const API_URL = import.meta.env.VITE_API_BASE || "/api";