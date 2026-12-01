import api from "./api";
export type CartItem = { productId: string; quantity: number };
export const shoppingService = {
  products: () => api.get("/products").then((r) => r.data),
  product: (slug: string) => api.get(`/products/${slug}`).then((r) => r.data),
  checkout: (payload: { items: CartItem[]; shipping: any; payment: any }) =>
    api.post("/checkout", payload).then((r) => r.data),
  orders: () => api.get("/orders/me").then((r) => r.data),
};
