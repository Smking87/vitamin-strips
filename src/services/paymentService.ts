import type { CartItem, CustomerInfo, PaymentMethod, PaymentResult } from '../types';
import { createOrder, updateOrderStatus } from './orderService';

// Simulate payment processing delay
function delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Validate customer info
export function validateCustomerInfo(customer: CustomerInfo): string[] {
    const errors: string[] = [];

    if (!customer.firstName.trim()) errors.push('שם פרטי נדרש');
    if (!customer.lastName.trim()) errors.push('שם משפחה נדרש');
    if (!customer.email.trim() || !customer.email.includes('@')) errors.push('אימייל לא תקין');
    if (!customer.phone.trim() || customer.phone.length < 9) errors.push('טלפון לא תקין');
    if (!customer.address.trim()) errors.push('כתובת נדרשת');
    if (!customer.city.trim()) errors.push('עיר נדרשת');

    return errors;
}

// Process payment (Demo Mode - simulates real payment)
export async function processPayment(
    items: CartItem[],
    customer: CustomerInfo,
    paymentMethod: PaymentMethod,
    total: number
): Promise<PaymentResult> {
    // Validate customer info first
    const validationErrors = validateCustomerInfo(customer);
    if (validationErrors.length > 0) {
        return {
            success: false,
            error: validationErrors[0],
        };
    }

    // Simulate payment processing
    await delay(1500 + Math.random() * 1000);

    // Demo mode: always succeeds
    // In production, this would call Stripe/PayPal APIs

    // Create order
    const order = createOrder(items, customer, paymentMethod, total);

    // Update status to paid
    updateOrderStatus(order.id, 'paid');

    // In production: send email confirmation, WhatsApp notification, etc.
    console.log('🎉 Order created:', order.orderNumber);

    return {
        success: true,
        orderId: order.id,
        orderNumber: order.orderNumber,
    };
}

// For future: Stripe integration
export async function processStripePayment(
    _paymentMethodId: string,
    _items: CartItem[],
    _customer: CustomerInfo,
    _total: number
): Promise<PaymentResult> {
    // This will be implemented when Stripe keys are provided
    // const stripe = await loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);
    // ...
    return { success: false, error: 'Stripe not configured' };
}

// For future: PayPal integration
export async function processPayPalPayment(
    _orderId: string,
    _items: CartItem[],
    _customer: CustomerInfo,
    _total: number
): Promise<PaymentResult> {
    // This will be implemented when PayPal client ID is provided
    return { success: false, error: 'PayPal not configured' };
}

// Generate Bit deep link (for mobile)
export function generateBitDeepLink(amount: number, description: string): string {
    // Note: This requires Bit Business setup
    // Format: bit://pay?amount=XXX&description=YYY&merchant=ZZZ
    const encodedDesc = encodeURIComponent(description);
    return `bit://pay?amount=${amount}&description=${encodedDesc}`;
}
