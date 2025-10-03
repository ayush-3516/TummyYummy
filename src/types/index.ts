export interface Maker {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
  distance: number;
  speciality: string;
  description: string;
  phone: string;
  kitchenImage: string;
  yearsOfCooking: number;
  certified: boolean;
}

export interface MenuItem {
  id: string;
  makerId: string;
  name: string;
  description: string;
  items: string[];
  price: number;
  image: string;
  available: boolean;
  orderBy: string;
  servingSize: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  customPrice?: number;
  totalOrders: number;
  lastOrderDate: string;
  paymentStatus: 'paid' | 'pending';
  pendingAmount: number;
  notes?: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  makerId: string;
  items: {
    menuItemId: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'delivered' | 'cancelled';
  orderDate: string;
  deliveryDate: string;
  paymentStatus: 'paid' | 'pending';
  deliveryAddress: string;
  notes?: string;
}

export interface Review {
  id: string;
  customerId: string;
  customerName: string;
  makerId: string;
  rating: number;
  comment: string;
  date: string;
  images?: string[];
}

export interface DailyStats {
  date: string;
  totalOrders: number;
  totalRevenue: number;
  pendingDeliveries: number;
  newCustomers: number;
}