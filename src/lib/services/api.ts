import axios from "axios";
import type { DailySalesResponse, Invoice, MonthlyReportResponse, Product, RestockPayload, User } from "@/lib/types";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

const normalizeArray = <T,>(payload: any): T[] => {
  if (Array.isArray(payload)) return payload as T[];
  if (Array.isArray(payload?.data)) return payload.data as T[];
  return [];
};

const unwrap = <T,>(payload: any): T => {
  if (payload?.data) return payload.data as T;
  return payload as T;
};

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("organic_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export const authService = {
  signup: (payload: { fullname: string; email: string; phone: string; password: string }) =>
    api.post("/auth/signup", payload).then((res) => res.data),
  login: (payload: { email: string; password: string }) =>
    api.post("/auth/login", payload).then((res) => res.data),
  getProfile: () => api.get("/user/profile").then((res) => res.data as User),
  updateProfile: (payload: Partial<User>) => api.put("/user/profile", payload).then((res) => res.data),
  forgotPassword: (payload: { email: string }) => api.post("/user/forgot-password", payload).then((res) => res.data),
  changePassword: (payload: { password: string }) => api.post("/user/change-password", payload).then((res) => res.data),
  deleteAccount: () => api.delete("/user/delete-account").then((res) => res.data)
};

export const productService = {
  listPublic: () => api.get("/products").then((res) => normalizeArray<Product>(res.data)),
  get: (id: string | number) => api.get(`/products/${id}`).then((res) => unwrap<Product>(res.data)),
  listAdmin: () => api.get("/admin/products").then((res) => normalizeArray<Product>(res.data)),
  create: (payload: FormData | Partial<Product>) =>
    api.post("/admin/products", payload, {
      headers: payload instanceof FormData ? { "Content-Type": "multipart/form-data" } : undefined
    }).then((res) => res.data),
  update: (id: string | number, payload: FormData | Partial<Product>) =>
    api.put(`/admin/products/${id}`, payload, {
      headers: payload instanceof FormData ? { "Content-Type": "multipart/form-data" } : undefined
    }).then((res) => res.data),
  remove: (id: string | number) => api.delete(`/admin/products/${id}`).then((res) => res.data)
};

export const restockService = {
  restock: (payload: RestockPayload) => api.post("/admin/restock", payload).then((res) => res.data)
};

export const orderService = {
  onlineOrders: () => api.get("/admin/orders").then((res) => res.data),
  physicalSales: () => api.get("/admin/physical-sales").then((res) => res.data),
  recordPhysicalSale: (payload: { productId: string | number; quantity: number; price: number }) =>
    api.post("/sales/physical-sale", {
      items: [{ product_id: payload.productId, quantity: payload.quantity, price: payload.price }]
    }).then((res) => res.data)
};

export const paymentService = {
  initialize: (payload: { items: Array<{ product_id: string | number; quantity: number; price: number }> }) =>
    api.post("/payments/initialize", payload).then((res) => res.data as Invoice),
  verify: (orderId: string | number) => api.post(`/payments/verify/${orderId}`).then((res) => res.data),
  reject: (orderId: string | number, reason?: string) =>
    api.post(`/payments/reject/${orderId}`, { reason }).then((res) => res.data)
};

export const adminService = {
  dailySales: () => api.get("/admin/sales/daily").then((res) => res.data as DailySalesResponse),
  createSalesGirl: (payload: { fullname: string; email: string; phone: string; password: string }) =>
    api.post("/admin/create-sales-girl", payload).then((res) => res.data),
  users: () => api.get("/admin/users").then((res) => res.data),
  reports: (params?: { month?: number; year?: number }) =>
    api.get("/admin/reports/monthly", { params }).then((res) => res.data as MonthlyReportResponse)
};

export default api;
