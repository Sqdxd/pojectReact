// Пользователь и его уровень доступа.
export const userRoles = { user: "user", admin: "admin" };
export function isAdmin(user) { return user?.role === userRoles.admin; }