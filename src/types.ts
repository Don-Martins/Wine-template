export interface WineReview {
  id: string;
  reviewerName: string;
  rating: number;
  date: string;
  comment: string;
  approved: boolean;
}

export interface WineSpecifications {
  style: string;
  alcoholPercentage: string;
  volume: string;
  oakAging: string;
  servingTemperature: string;
  corkType: string;
}

export interface WineProduct {
  id: string;
  name: string;
  type: 'Red' | 'White' | 'Sparkling' | 'Rosé' | 'Reserve' | 'Limited Edition';
  price: number;
  country: string;
  brand: string;
  vintage: string;
  rating: number;
  image: string;
  description: string;
  specifications: WineSpecifications;
  tastingNotes: string[];
  foodPairings: string[];
  reviews: WineReview[];
  stock: number;
}

export interface WineClubPlan {
  id: string;
  name: string;
  price: number;
  billing: string;
  badge: string;
  benefits: string[];
  description: string;
}

export interface WineEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  price: number;
  image: string;
  description: string;
  type: 'Private Tasting' | 'Wine Tasting' | 'Corporate' | 'Exclusive Dinner';
  maxCapacity: number;
  registeredCount: number;
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'Wine pairing' | 'Vintages' | 'Tasting Notes' | 'Vineyard Secrets';
  excerpt: string;
  content: string; // Dynamic markdown string
  image: string;
  date: string;
  readingTime: string;
  author: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  vintage: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'Pending' | 'Processing' | 'Delivered' | 'Cancelled';
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  paymentMethod: 'Stripe' | 'Paystack' | 'Flutterwave' | 'Bank Transfer';
  address: {
    street: string;
    city: string;
    country: string;
  };
  trackingId: string;
  loyaltyPointsEarned: number;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  membershipStatus: 'None' | 'Collector Club' | 'Sommelier Circle' | 'Imperial Reserve';
  loyaltyPoints: number;
  address: {
    street: string;
    city: string;
    country: string;
  };
}
