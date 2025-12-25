import type { Order, CustomerInfo, CartItem, PaymentMethod } from '../types';

// Generate a unique order number like VS-20241224-XXXX
function generateOrderNumber(): string {
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `VS-${dateStr}-${random}`;
}

// Generate unique ID
function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

// Get orders from localStorage
export function getOrders(): Order[] {
    const saved = localStorage.getItem('vstrips_orders');
    return saved ? JSON.parse(saved) : [];
}

// Save orders to localStorage
function saveOrders(orders: Order[]): void {
    localStorage.setItem('vstrips_orders', JSON.stringify(orders));
}

// Create a new order
export function createOrder(
    items: CartItem[],
    customer: CustomerInfo,
    paymentMethod: PaymentMethod,
    total: number
): Order {
    const now = new Date().toISOString();

    const order: Order = {
        id: generateId(),
        orderNumber: generateOrderNumber(),
        items,
        customer,
        paymentMethod,
        status: 'pending',
        total,
        shipping: 0, // Free shipping
        createdAt: now,
        updatedAt: now,
    };

    const orders = getOrders();
    orders.unshift(order); // Add to beginning
    saveOrders(orders);

    return order;
}

// Update order status
export function updateOrderStatus(orderId: string, status: Order['status']): Order | null {
    const orders = getOrders();
    const index = orders.findIndex(o => o.id === orderId);

    if (index === -1) return null;

    orders[index].status = status;
    orders[index].updatedAt = new Date().toISOString();
    saveOrders(orders);

    return orders[index];
}

// Get order by ID
export function getOrderById(orderId: string): Order | null {
    const orders = getOrders();
    return orders.find(o => o.id === orderId) || null;
}

// Get order by order number
export function getOrderByNumber(orderNumber: string): Order | null {
    const orders = getOrders();
    return orders.find(o => o.orderNumber === orderNumber) || null;
}
