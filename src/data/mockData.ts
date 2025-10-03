import { Maker, MenuItem, Customer, Order, Review, DailyStats } from '../types';

export const mockMakers: Maker[] = [
  {
    id: '1',
    name: 'Rekhaben\'s Kitchen',
    image: 'https://images.unsplash.com/photo-1589216187072-e625562d7482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBob21lJTIwa2l0Y2hlbiUyMHdvbWFuJTIwY29va2luZ3xlbnwxfHx8fDE3NTk0NzI2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    reviewCount: 234,
    distance: 2.3,
    speciality: 'Gujarati Thali',
    description: 'Authentic homemade Gujarati food with love and care for 15+ years',
    phone: '+91 9876543210',
    kitchenImage: 'https://images.unsplash.com/photo-1589216187072-e625562d7482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBob21lJTIwa2l0Y2hlbiUyMHdvbWFuJTIwY29va2luZ3xlbnwxfHx8fDE3NTk0NzI2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    yearsOfCooking: 15,
    certified: true
  },
  {
    id: '2',
    name: 'Meera Aunty\'s Food',
    image: 'https://images.unsplash.com/photo-1589216187072-e625562d7482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBob21lJTIwa2l0Y2hlbiUyMHdvbWFuJTIwY29va2luZ3hlbnwxfHx8fDE3NTk0NzI2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.6,
    reviewCount: 156,
    distance: 1.8,
    speciality: 'Punjabi Cuisine',
    description: 'Delicious Punjabi home cooking with authentic flavors',
    phone: '+91 9876543211',
    kitchenImage: 'https://images.unsplash.com/photo-1589216187072-e625562d7482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBob21lJTIwa2l0Y2hlbiUyMHdvbWFuJTIwY29va2luZ3xlbnwxfHx8fDE3NTk0NzI2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    yearsOfCooking: 12,
    certified: true
  },
  {
    id: '3',
    name: 'Priya\'s Home Kitchen',
    image: 'https://images.unsplash.com/photo-1589216187072-e625562d7482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBob21lJTIwa2l0Y2hlbiUyMHdvbWFuJTIwY29va2luZ3xlbnwxfHx8fDE3NTk0NzI2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    reviewCount: 89,
    distance: 3.1,
    speciality: 'South Indian',
    description: 'Traditional South Indian meals prepared with authentic recipes',
    phone: '+91 9876543212',
    kitchenImage: 'https://images.unsplash.com/photo-1589216187072-e625562d7482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBob21lJTIwa2l0Y2hlbiUyMHdvbWFuJTIwY29va2luZ3xlbnwxfHx8fDE3NTk0NzI2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    yearsOfCooking: 8,
    certified: false
  }
];

export const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    makerId: '1',
    name: 'Complete Gujarati Thali',
    description: 'Traditional Gujarati thali with seasonal vegetables',
    items: ['Roti (4 pcs)', 'Dal', 'Shaak (2 types)', 'Rice', 'Salad', 'Pickle', 'Papad'],
    price: 85,
    image: 'https://images.unsplash.com/photo-1732382642488-b5cc395e685c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndWphcmF0aSUyMGZvb2QlMjB0aGFsaXxlbnwxfHx8fDE3NTk0NzI2NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    available: true,
    orderBy: '10:00 AM',
    servingSize: '1 person'
  },
  {
    id: '2',
    makerId: '2',
    name: 'Punjabi Combo Meal',
    description: 'Hearty Punjabi meal with rich gravies',
    items: ['Roti (3 pcs)', 'Dal Makhani', 'Paneer Curry', 'Rice', 'Raita', 'Pickle'],
    price: 90,
    image: 'https://images.unsplash.com/photo-1711153419402-336ee48f2138?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0aGFsaSUyMGZvb2QlMjBob21lbWFkZXxlbnwxfHx8fDE3NTk0NzI2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    available: true,
    orderBy: '11:00 AM',
    servingSize: '1 person'
  },
  {
    id: '3',
    makerId: '3',
    name: 'South Indian Meals',
    description: 'Authentic South Indian lunch plate',
    items: ['Rice', 'Sambar', 'Rasam', 'Kootu', 'Poriyal', 'Curd', 'Pickle', 'Papad'],
    price: 75,
    image: 'https://images.unsplash.com/photo-1711153419402-336ee48f2138?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0aGFsaSUyMGZvb2QlMjBob21lbWFkZXxlbnwxfHx8fDE3NTk0NzI2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    available: true,
    orderBy: '10:30 AM',
    servingSize: '1 person'
  }
];

export const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'Ramesh Patel',
    phone: '+91 9876543213',
    address: 'A-101, Green Park Society, Ahmedabad',
    customPrice: 80,
    totalOrders: 45,
    lastOrderDate: '2025-10-02',
    paymentStatus: 'paid',
    pendingAmount: 0,
    notes: 'Monthly subscriber, prefers less spicy food'
  },
  {
    id: '2',
    name: 'Priya Shah',
    phone: '+91 9876543214',
    address: 'B-205, Sunrise Apartments, Ahmedabad',
    customPrice: 70,
    totalOrders: 23,
    lastOrderDate: '2025-10-01',
    paymentStatus: 'pending',
    pendingAmount: 560,
    notes: 'Family friend, special discount'
  },
  {
    id: '3',
    name: 'Kiran Desai',
    phone: '+91 9876543215',
    address: 'C-301, Royal Heights, Ahmedabad',
    totalOrders: 12,
    lastOrderDate: '2025-09-30',
    paymentStatus: 'pending',
    pendingAmount: 170,
    notes: 'New customer'
  }
];

export const mockOrders: Order[] = [
  {
    id: '1',
    customerId: '1',
    customerName: 'Ramesh Patel',
    makerId: '1',
    items: [
      {
        menuItemId: '1',
        name: 'Complete Gujarati Thali',
        quantity: 2,
        price: 80
      }
    ],
    totalAmount: 160,
    status: 'confirmed',
    orderDate: '2025-10-03',
    deliveryDate: '2025-10-03',
    paymentStatus: 'paid',
    deliveryAddress: 'A-101, Green Park Society, Ahmedabad'
  },
  {
    id: '2',
    customerId: '2',
    customerName: 'Priya Shah',
    makerId: '1',
    items: [
      {
        menuItemId: '1',
        name: 'Complete Gujarati Thali',
        quantity: 1,
        price: 70
      }
    ],
    totalAmount: 70,
    status: 'preparing',
    orderDate: '2025-10-03',
    deliveryDate: '2025-10-03',
    paymentStatus: 'pending',
    deliveryAddress: 'B-205, Sunrise Apartments, Ahmedabad'
  },
  {
    id: '3',
    customerId: '3',
    customerName: 'Kiran Desai',
    makerId: '1',
    items: [
      {
        menuItemId: '1',
        name: 'Complete Gujarati Thali',
        quantity: 1,
        price: 85
      }
    ],
    totalAmount: 85,
    status: 'pending',
    orderDate: '2025-10-03',
    deliveryDate: '2025-10-03',
    paymentStatus: 'pending',
    deliveryAddress: 'C-301, Royal Heights, Ahmedabad'
  }
];

export const mockReviews: Review[] = [
  {
    id: '1',
    customerId: '1',
    customerName: 'Ramesh P.',
    makerId: '1',
    rating: 5,
    comment: 'Excellent taste! Just like my mother used to make. The thali is very filling and worth every penny.',
    date: '2025-10-01'
  },
  {
    id: '2',
    customerId: '2',
    customerName: 'Priya S.',
    makerId: '1',
    rating: 4,
    comment: 'Very good food quality and timely delivery. The rotis are soft and fresh.',
    date: '2025-09-28'
  }
];

export const mockDailyStats: DailyStats = {
  date: '2025-10-03',
  totalOrders: 32,
  totalRevenue: 2640,
  pendingDeliveries: 8,
  newCustomers: 2
};