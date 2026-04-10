export interface CartItem {
  id?: number;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  product?: {
    id: number;
    name?: string;
    price?: number;
    imageUrl?: string;
  };
}
