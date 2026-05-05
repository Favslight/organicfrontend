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

export type OrderItem = {
  id?: string | number;
  product_id: string | number;
  quantity: number;
  price: number;
  product_name?: string;
  total?: number;
};

export type BankDetails = {
  account_number: string;
  account_name: string;
  bank_name: string;
};

export type Invoice = {
  order_id: string | number;
  reference: string;
  total_amount: number;
  created_at: string;
  bank_details: BankDetails;
  payment_instructions: string;
};

export type Order = {
  id: string | number;
  total?: number;
  total_amount?: number;
  payment_status?: string;
  payment_reference?: string;
  status?: string;
  verified_by?: string | number;
  verified_by_name?: string;
  verified_at?: string;
  created_at?: string;
  createdAt?: string;
  user_id?: string | number;
  customer_name?: string;
  customer_email?: string;
  customer_phone?: string;
  items?: OrderItem[];
};

export type PhysicalSale = {
  id: string | number;
  total: number;
  sales_girl_name?: string;
  sales_girl_id?: string | number;
  created_at?: string;
  items?: OrderItem[];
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
