export interface OrderItem {
  id?: number;
  productId: number;
  quantity: number;
  price: number;
}

export interface Order {
  id?: number;
  customerId: number;
  totalAmount: number;
  shippingAddress: string;
  status?: string;
  orderDate?: string;
  items: OrderItem[];
}
