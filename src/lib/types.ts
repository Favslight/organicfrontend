export type Role = "ADMIN" | "SALES_GIRL" | "CUSTOMER";

export type Product = {
  id: string | number;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  image_url?: string;
  inStock?: boolean;
  stock?: number;
  stock_quantity?: number;
};

export type CartItem = Product & {
  quantity: number;
};

export type User = {
  id: string;
  fullname: string;
  email: string;
  phone?: string;
  role: Role;
};

export type Order = {
  id: string | number;
  total?: number;
  total_amount?: number;
  payment_status?: string;
  status?: string;
  created_at?: string;
  createdAt?: string;
};

export type PhysicalSale = {
  id: string | number;
  total?: number;
  total_amount?: number;
  sales_girl?: string;
  sales_girl_id?: string | number;
  created_at?: string;
};

export type RestockPayload = {
  product_id: string | number;
  quantity_added: number;
};

export type DailySalesResponse = {
  date: string;
  physical_sales: number;
  online_sales: number;
};

export type MonthlyReportResponse = {
  month: string;
  total_physical_sales: number;
  total_online_sales: number;
  total_restocks: number;
  total_revenue: number;
};
