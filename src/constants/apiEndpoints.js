export const API = {
  AUTH: { LOGIN: '/auth/login', LOGOUT: '/auth/logout' },
  USERS: { LIST: '/users', DETAIL: (id) => `/users/${id}` },
}
