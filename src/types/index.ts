export interface ProductMetadata {
    id: string;
    color: string;
    accent: string;
    price: number;
}

export interface CartItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image?: string;
    color?: string;
}

export interface CustomerInfo {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    zipCode: string;
}

export type PaymentMethod = 'card' | 'paypal' | 'bit';

export type OrderStatus = 'pending' | 'processing' | 'paid' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
    id: string;
    orderNumber: string;
    items: CartItem[];
    customer: CustomerInfo;
    paymentMethod: PaymentMethod;
    status: OrderStatus;
    total: number;
    shipping: number;
    createdAt: string;
    updatedAt: string;
}

export interface PaymentResult {
    success: boolean;
    orderId?: string;
    orderNumber?: string;
    error?: string;
}
