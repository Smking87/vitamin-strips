import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Order } from '../types';
import { getOrders, getOrderByNumber } from '../services/orderService';

interface OrderContextType {
    currentOrder: Order | null;
    setCurrentOrder: (order: Order | null) => void;
    orders: Order[];
    refreshOrders: () => void;
    findOrder: (orderNumber: string) => Order | null;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
    const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
    const [orders, setOrders] = useState<Order[]>(() => getOrders());

    const refreshOrders = () => {
        setOrders(getOrders());
    };

    const findOrder = (orderNumber: string): Order | null => {
        return getOrderByNumber(orderNumber);
    };

    return (
        <OrderContext.Provider value={{
            currentOrder,
            setCurrentOrder,
            orders,
            refreshOrders,
            findOrder
        }}>
            {children}
        </OrderContext.Provider>
    );
}

export const useOrder = () => {
    const context = useContext(OrderContext);
    if (!context) throw new Error('useOrder must be used within an OrderProvider');
    return context;
};
