const API_BASE = "/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.message || "Something went wrong");
    error.status = response.status;
    error.payload = payload;
    throw error;
  }
  return payload;
}

export const registerUser = (data) => request("/auth/register", { method: "POST", body: JSON.stringify(data) });
export const verifyEmail = (data) => request("/auth/verify-email", { method: "POST", body: JSON.stringify(data) });
export const sendVerificationCode = (data) => request("/auth/send-verification-code", { method: "POST", body: JSON.stringify(data) });
export const loginUser = (data) => request("/auth/login", { method: "POST", body: JSON.stringify(data) });
export const logoutUser = () => request("/auth/logout", { method: "POST" });
export const getCurrentUser = () => request("/auth/me");
export const updateProfile = (data) => request("/auth/profile", { method: "PATCH", body: JSON.stringify(data) });

export const fetchProducts = (query = "") => request(`/products${query}`);
export const fetchProduct = (slug) => request(`/products/${encodeURIComponent(slug)}`);
export const addProduct = (data) => request("/products", { method: "POST", body: JSON.stringify(data) });
export const updateProduct = (id, data) => request(`/products/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteProduct = (id) => request(`/products/${id}`, { method: "DELETE" });
export const createOrder = (items) => request("/orders", { method: "POST", body: JSON.stringify({ items }) });
export const fetchOrders = () => request("/orders");
export const updateOrderStatus = (id, status) => request(`/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
export const getCart = () => request("/cart");
export const addCartItem = (data) => request("/cart/items", { method: "POST", body: JSON.stringify(data) });
export const updateCartItem = (id, quantity) => request(`/cart/items/${id}`, { method: "PATCH", body: JSON.stringify({ quantity }) });
export const removeCartItem = (id) => request(`/cart/items/${id}`, { method: "DELETE" });
export const clearRemoteCart = () => request("/cart", { method: "DELETE" });
export async function getFavorites() {
  const result = await request("/favorites");
  return {
    ...result,
    favorites: (result.favorites || []).map(normalizeProduct),
  };
}
export const addFavorite = (productId) => request(`/favorites/${productId}`, { method: "POST" });
export const removeFavorite = (productId) => request(`/favorites/${productId}`, { method: "DELETE" });
export const clearRemoteFavorites = () => request("/favorites", { method: "DELETE" });
export const fetchAdminStats = () => request("/admin/stats");
export const fetchUsers = () => request("/admin/users");

export function normalizeProduct(product) {
  if (!product) return null;
  const id = product.id || product._id;
  const images = product.images?.length ? product.images : [product.image].filter(Boolean);
  return {
    ...product,
    id,
    slug: product.slug || id,
    images,
    newArrival: Boolean(product.newArrival ?? product.isNewArrival),
    bestseller: Boolean(product.bestseller ?? product.isBestSeller),
  };
}

export async function getProducts(query = "") {
  const products = await fetchProducts(query);
  return Array.isArray(products) ? products.map(normalizeProduct) : [];
}