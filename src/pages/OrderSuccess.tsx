import { useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Package, Truck, Home, Copy, MessageCircle } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Button } from '../components/ui/Button';
import { useOrder } from '../context/OrderContext';
import { useLanguage } from '../context/LanguageContext';

export function OrderSuccess() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { currentOrder, findOrder } = useOrder();
    const { language } = useLanguage();

    const orderNumber = searchParams.get('order');
    const order = currentOrder || (orderNumber ? findOrder(orderNumber) : null);

    const t = {
        title: language === 'he' ? 'ההזמנה התקבלה!' : 'Order Confirmed!',
        thanks: language === 'he' ? 'תודה על הרכישה' : 'Thank you for your purchase',
        orderNumber: language === 'he' ? 'מספר הזמנה' : 'Order Number',
        orderSent: language === 'he' ? 'אישור נשלח למייל' : 'Confirmation sent to email',
        estimatedDelivery: language === 'he' ? 'משלוח משוער' : 'Estimated Delivery',
        days: language === 'he' ? 'ימי עסקים' : 'business days',
        whatNext: language === 'he' ? 'מה עכשיו?' : "What's Next?",
        step1: language === 'he' ? 'קיבלת אימייל עם פרטי ההזמנה' : 'You received an email with order details',
        step2: language === 'he' ? 'נכין את ההזמנה תוך 24 שעות' : "We'll prepare your order within 24 hours",
        step3: language === 'he' ? 'תקבל עדכון כשההזמנה תצא למשלוח' : "You'll get notified when shipped",
        backHome: language === 'he' ? 'חזרה לדף הבית' : 'Back Home',
        continueShopping: language === 'he' ? 'המשך קניות' : 'Continue Shopping',
        copyOrder: language === 'he' ? 'העתק מספר הזמנה' : 'Copy Order Number',
        shareWhatsApp: language === 'he' ? 'שתף בוואטסאפ' : 'Share on WhatsApp',
        copied: language === 'he' ? 'הועתק!' : 'Copied!',
    };

    useEffect(() => {
        // If no order found, redirect to home
        if (!order && !orderNumber) {
            // Give a moment for context to load
            const timeout = setTimeout(() => {
                if (!order) navigate('/');
            }, 2000);
            return () => clearTimeout(timeout);
        }
    }, [order, orderNumber, navigate]);

    const copyOrderNumber = () => {
        if (order) {
            navigator.clipboard.writeText(order.orderNumber);
        }
    };

    const shareOnWhatsApp = () => {
        if (order) {
            const text = language === 'he'
                ? `🎉 הזמנתי עכשיו מ-VStrips!\nמספר הזמנה: ${order.orderNumber}\nסה"כ: ₪${order.total}`
                : `🎉 Just ordered from VStrips!\nOrder #: ${order.orderNumber}\nTotal: ₪${order.total}`;
            window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
        }
    };

    // Calculate estimated delivery (3-5 business days)
    const getEstimatedDelivery = () => {
        const today = new Date();
        const minDays = 3;
        const maxDays = 5;
        const minDate = new Date(today);
        const maxDate = new Date(today);
        minDate.setDate(today.getDate() + minDays);
        maxDate.setDate(today.getDate() + maxDays);

        const formatDate = (date: Date) => {
            return date.toLocaleDateString(language === 'he' ? 'he-IL' : 'en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric'
            });
        };

        return `${formatDate(minDate)} - ${formatDate(maxDate)}`;
    };

    if (!order) {
        return (
            <PageWrapper>
                <div className="min-h-screen flex items-center justify-center">
                    <div className="animate-pulse text-center">
                        <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full"></div>
                        <div className="h-4 bg-gray-200 rounded w-48 mx-auto"></div>
                    </div>
                </div>
            </PageWrapper>
        );
    }

    return (
        <PageWrapper>
            <div className="min-h-screen pt-24 pb-20 bg-gradient-to-b from-green-50 to-white">
                <div className="container mx-auto px-6 max-w-2xl">
                    {/* Success Animation */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', duration: 0.6 }}
                        className="text-center mb-8"
                    >
                        <div className="w-24 h-24 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                <CheckCircle className="w-12 h-12 text-green-500" />
                            </motion.div>
                        </div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-4xl md:text-5xl font-black mb-2"
                        >
                            {t.title}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-xl text-gray-600"
                        >
                            {t.thanks}
                        </motion.p>
                    </motion.div>

                    {/* Order Number Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="bg-white rounded-3xl p-8 shadow-xl shadow-black/5 mb-8"
                    >
                        <div className="text-center mb-6">
                            <p className="text-sm text-gray-500 mb-2">{t.orderNumber}</p>
                            <p className="text-3xl font-mono font-bold tracking-wider">{order.orderNumber}</p>
                        </div>

                        <div className="flex gap-3 justify-center">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={copyOrderNumber}
                                className="flex items-center gap-2"
                            >
                                <Copy size={16} />
                                {t.copyOrder}
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={shareOnWhatsApp}
                                className="flex items-center gap-2 text-green-600 border-green-200 hover:bg-green-50"
                            >
                                <MessageCircle size={16} />
                                {t.shareWhatsApp}
                            </Button>
                        </div>

                        <div className="mt-6 pt-6 border-t border-gray-100">
                            <p className="text-sm text-gray-500 text-center">{t.orderSent}: {order.customer.email}</p>
                        </div>
                    </motion.div>

                    {/* Estimated Delivery */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="bg-white rounded-3xl p-6 shadow-lg shadow-black/5 mb-8"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                <Truck className="text-blue-500" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">{t.estimatedDelivery}</p>
                                <p className="font-bold text-lg">{getEstimatedDelivery()}</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* What's Next */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="bg-white rounded-3xl p-8 shadow-lg shadow-black/5 mb-8"
                    >
                        <h2 className="text-xl font-bold mb-6">{t.whatNext}</h2>
                        <div className="space-y-4">
                            {[t.step1, t.step2, t.step3].map((step, i) => (
                                <div key={i} className="flex items-start gap-4">
                                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center font-bold text-sm">
                                        {i + 1}
                                    </div>
                                    <p className="text-gray-700 pt-1">{step}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Order Summary */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="bg-white rounded-3xl p-8 shadow-lg shadow-black/5 mb-8"
                    >
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Package size={20} />
                            {language === 'he' ? 'סיכום הזמנה' : 'Order Summary'}
                        </h2>
                        <div className="space-y-4">
                            {order.items.map((item) => (
                                <div key={item.id} className="flex justify-between items-center">
                                    <div className="flex items-center gap-3">
                                        <span className="font-medium">{item.name}</span>
                                        <span className="text-gray-400">x{item.quantity}</span>
                                    </div>
                                    <span className="font-mono">₪{item.price * item.quantity}</span>
                                </div>
                            ))}
                            <div className="pt-4 border-t border-gray-100 flex justify-between font-bold text-lg">
                                <span>{language === 'he' ? 'סה"כ' : 'Total'}</span>
                                <span>₪{order.total}</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Actions */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Link to="/">
                            <Button size="lg" className="w-full sm:w-auto flex items-center gap-2">
                                <Home size={18} />
                                {t.backHome}
                            </Button>
                        </Link>
                        <Link to="/products">
                            <Button size="lg" variant="outline" className="w-full sm:w-auto">
                                {t.continueShopping}
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </PageWrapper>
    );
}
