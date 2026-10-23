export type StoreOrderStatus =
  | "pending_confirmation"
  | "processing"
  | "shipped"
  | "delivered"
  | "return_requested"
  | "returned"
  | "cancelled";

export type PaymentMethod = "cod" | "mercadopago";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export type StoreOrderLine = {
  productId: string;
  title: string;
  quantity: number;
  unitPrice: number;
  currency: string;
  imageUrl?: string;
  size?: string;
};

export type StoreOrderShipping = {
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  departmentCode: string;
  departmentName: string;
  city: string;
  address: string;
  neighborhood?: string;
};

export type StoreOrder = {
  id: string;
  uid: string;
  shopOrderId: string;
  status: StoreOrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  lines: StoreOrderLine[];
  shipping: StoreOrderShipping;
  subtotal: number;
  shippingAmount?: number;
  total: number;
  currency: string;
  notes?: string;
  returnReason?: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateStoreOrderInput = Omit<
  StoreOrder,
  "id" | "createdAt" | "updatedAt"
>;
