export type ProductCategory = string;

export type FilterCategory = 'All' | string;

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type PaymentMethod = 'cod' | 'online';

export type LanguageMode = 'en' | 'bn';

export interface CategoryItem {
  id: string;
  name: string;
  nameBn: string;
}

export interface ProductColor {
  name: string;
  nameBn: string;
  hex: string;
  price?: number;
  compareAtPrice?: number;
  imageUrl?: string;
}

export type ProductVisualType =
  | 'overshirt'
  | 'midi-dress'
  | 'oxford-shirt'
  | 'lounge-trousers'
  | 'fleece-hoodie'
  | 'cable-sweater'
  | 'beanie-scarf'
  | 'puffer-jacket'
  | 'glow-serum'
  | 'foam-cleanser'
  | 'uv-sunscreen'
  | 'barrier-cream'
  | 'anc-earbuds'
  | 'desk-lamp'
  | 'mini-fan'
  | 'desk-organizer';

export interface Product {
  id: string;
  name: string;
  nameBn: string;
  category: string;
  categoryBn: string;
  price: number;
  compareAtPrice?: number;
  tag?: string;
  description: string;
  descriptionBn: string;
  specs?: string[];
  imageUrl?: string;
  sizes: string[];
  colors: ProductColor[];
  visualType: ProductVisualType;
  featured?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  nameBn: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  size: string;
  color: ProductColor;
  quantity: number;
  visualType: ProductVisualType;
  imageUrl?: string;
}

export interface PaymentMethodConfig {
  id: string;
  name: string;
  kind: 'mobile-banking' | 'bank';
  active: boolean;
  accountNumber: string;
  accountType?: 'Personal' | 'Merchant' | 'Agent';
  instructions: string;
  bankName?: string;
  accountHolderName?: string;
  branchName?: string;
  routingNumber?: string;
}

export interface DeliveryZoneConfig {
  id: string;
  name: string;
  nameBn?: string;
  charge: number;
  estimatedDays: string;
}

export interface DeliverySettings {
  zones: DeliveryZoneConfig[];
  freeDeliveryEnabled: boolean;
  freeDeliveryMinAmount: number;
}

export type OrderStatus =
  | 'Pending Verification'
  | 'Payment Confirmed'
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export type OrderPaymentStatus = 'Unpaid' | 'Pending Verification' | 'Verified';

export type CourierService = 'Steadfast' | 'Pathao' | 'RedX' | 'Sundarban' | 'Other';

export interface OrderRecord {
  orderNumber: string;
  customerName: string;
  phone: string;
  districtThana: string;
  address: string;
  note?: string;
  deliveryZoneId: string;
  deliveryZoneName: string;
  paymentType: PaymentMethod;
  paymentMethodName: string;
  paymentAccountInfo?: string;
  senderInfo?: string;
  trxId?: string;
  paymentStatus: OrderPaymentStatus;
  orderStatus: OrderStatus;
  courierService?: CourierService;
  trackingId?: string;
  items: CartItem[];
  subtotal: number;
  onlineDiscount: number;
  deliveryFee: number;
  freeDeliveryApplied: boolean;
  total: number;
  placedAt: string;
}
