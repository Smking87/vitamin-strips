import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrder } from '../context/OrderContext';
import { Button } from '../components/ui/Button';
import { CreditCard, Wallet, Lock, Smartphone, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SEOHead } from '../components/seo/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import { validateCustomerInfo } from '../services/paymentService';
import { createOrder, updateOrderStatus } from '../services/orderService';
import type { CustomerInfo, PaymentMethod } from '../types';

export function Checkout() {
    const navigate = useNavigate();
    const { items, total, removeItem } = useCart();
    const { setCurrentOrder } = useOrder();
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const { language } = useLanguage();
    const t = translations[language].checkout;

    // Customer form state
    const [customer, setCustomer] = useState<CustomerInfo>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zipCode: '',
    });

    const updateCustomer = (field: keyof CustomerInfo, value: string) => {
        setCustomer(prev => ({ ...prev, [field]: value }));
        setError(null);
    };

    // Validate before payment
    const validateBeforePayment = (): boolean => {
        const errors = validateCustomerInfo(customer);
        if (errors.length > 0) {
            setError(errors[0]);
            return false;
        }
        return true;
    };

    // Handle successful payment
    const handlePaymentSuccess = (paymentMethodUsed: PaymentMethod) => {
        // Create order
        const order = createOrder(items, customer, paymentMethodUsed, total);
        updateOrderStatus(order.id, 'paid');
        setCurrentOrder(order);

        // Clear cart
        items.forEach(item => removeItem(item.id));

        // Navigate to success
        navigate(`/order-success?order=${order.orderNumber}`);
    };

    // Demo payment for all methods
    const handlePayment = async () => {
        if (!validateBeforePayment()) return;

        setIsProcessing(true);

        // Simulate processing
        await new Promise(resolve => setTimeout(resolve, 2000));

        handlePaymentSuccess(paymentMethod);
    };

    if (items.length === 0) {
        return (
            <PageWrapper>
                <SEOHead
                    title={language === 'he' ? 'צ\'קאאוט' : 'Checkout'}
                    description={t.empty}
                />
                <div className="min-h-screen flex flex-col items-center justify-center text-center p-6">
                    <h2 className="text-3xl font-bold mb-4">{t.empty}</h2>
                    <Link to="/products">
                        <Button variant="outline">{t.backToShop}</Button>
                    </Link>
                </div>
            </PageWrapper>
        );
    }

    return (
        <PageWrapper>
            <SEOHead
                title={language === 'he' ? 'צ\'קאאוט' : 'Checkout'}
                description={language === 'he' ? 'השלם את ההזמנה שלך' : 'Complete your order'}
            />
            <div className="min-h-screen pt-32 pb-20 container mx-auto px-6">
                <h1 className="text-4xl font-bold mb-10 text-center">{t.title}</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Right Column: Order Summary */}
                    <div className="order-2 lg:order-1">
                        <div className="bg-surface p-8 rounded-3xl border border-white/10 sticky top-32">
                            <h2 className="text-2xl font-bold mb-6 border-b border-gray-100 pb-4">{t.orderSummary}</h2>
                            <div className="space-y-4 mb-6">
                                {items.map((item) => (
                                    <div key={item.id} className="flex justify-between items-center">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                                                {item.image ? (
                                                    <img src={item.image} className="w-full h-full object-cover rounded-lg" />
                                                ) : (
                                                    <img
                                                        src={`/${item.id}-logo.png`}
                                                        className="w-8 h-8 object-contain"
                                                        onError={(e) => e.currentTarget.style.display = 'none'}
                                                    />
                                                )}
                                            </div>
                                            <div>
                                                <p className="font-bold">{item.name}</p>
                                                <p className="text-sm text-gray-500">x{item.quantity}</p>
                                            </div>
                                        </div>
                                        <span className="font-mono">₪{item.price * item.quantity}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-gray-100 pt-4 space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-500">{t.shipping}</span>
                                    <span className="font-bold text-green-500">{t.free}</span>
                                </div>
                                <div className="flex justify-between text-xl font-bold pt-2">
                                    <span>{t.total}</span>
                                    <span>₪{total}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Left Column: Payment & Shipping */}
                    <div className="order-1 lg:order-2 space-y-8">
                        {/* Shipping Form */}
                        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                {t.personalDetails}
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder={t.firstName}
                                    value={customer.firstName}
                                    onChange={(e) => updateCustomer('firstName', e.target.value)}
                                    className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0"
                                />
                                <input
                                    type="text"
                                    placeholder={t.lastName}
                                    value={customer.lastName}
                                    onChange={(e) => updateCustomer('lastName', e.target.value)}
                                    className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0"
                                />
                                <input
                                    type="email"
                                    placeholder={t.email}
                                    value={customer.email}
                                    onChange={(e) => updateCustomer('email', e.target.value)}
                                    className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0 md:col-span-2"
                                />
                                <input
                                    type="tel"
                                    placeholder={t.phone}
                                    value={customer.phone}
                                    onChange={(e) => updateCustomer('phone', e.target.value)}
                                    className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0 md:col-span-2"
                                />
                                <input
                                    type="text"
                                    placeholder={t.address}
                                    value={customer.address}
                                    onChange={(e) => updateCustomer('address', e.target.value)}
                                    className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0 md:col-span-2"
                                />
                                <input
                                    type="text"
                                    placeholder={t.city}
                                    value={customer.city}
                                    onChange={(e) => updateCustomer('city', e.target.value)}
                                    className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0"
                                />
                                <input
                                    type="text"
                                    placeholder={t.zipCode}
                                    value={customer.zipCode}
                                    onChange={(e) => updateCustomer('zipCode', e.target.value)}
                                    className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0"
                                />
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                {t.paymentMethod}
                            </h2>

                            <div className="grid grid-cols-3 gap-4 mb-8">
                                <button
                                    onClick={() => setPaymentMethod('card')}
                                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${paymentMethod === 'card' ? 'border-black bg-black text-white' : 'border-gray-100 hover:border-gray-300'}`}
                                >
                                    <CreditCard />
                                    <span className="font-bold text-sm">{t.creditCard}</span>
                                </button>
                                <button
                                    onClick={() => setPaymentMethod('bit')}
                                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${paymentMethod === 'bit' ? 'border-[#3DD4C5] bg-[#3DD4C5] text-white' : 'border-gray-100 hover:border-gray-300'}`}
                                >
                                    <Smartphone />
                                    <span className="font-bold text-sm">{t.bit}</span>
                                </button>
                                <button
                                    onClick={() => setPaymentMethod('paypal')}
                                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${paymentMethod === 'paypal' ? 'border-[#0070BA] bg-[#0070BA] text-white' : 'border-gray-100 hover:border-gray-300'}`}
                                >
                                    <Wallet />
                                    <span className="font-bold text-sm">{t.paypal}</span>
                                </button>
                            </div>

                            <AnimatePresence mode="wait">
                                {paymentMethod === 'card' && (
                                    <motion.div
                                        key="card"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="space-y-4"
                                    >
                                        <div className="relative">
                                            <CreditCard className="absolute top-4 right-4 text-gray-400" size={20} />
                                            <input type="text" placeholder={t.cardNumber} className="w-full p-4 pr-12 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <input type="text" placeholder={t.expiry} className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0" />
                                            <input type="text" placeholder={t.cvv} className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0" />
                                        </div>
                                        <input type="text" placeholder={t.cardHolder} className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0" />
                                        <p className="text-xs text-center text-gray-400">
                                            🔒 {language === 'he' ? 'Demo Mode - הזמנה לדוגמה' : 'Demo Mode - Sample Order'}
                                        </p>
                                    </motion.div>
                                )}

                                {paymentMethod === 'bit' && (
                                    <motion.div
                                        key="bit"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="text-center p-8 bg-[#E8FAF8] rounded-xl border border-[#3DD4C5]/30"
                                    >
                                        <div className="w-24 h-24 mx-auto mb-4 bg-white rounded-xl flex items-center justify-center shadow-lg">
                                            <Smartphone className="text-[#3DD4C5]" size={40} />
                                        </div>
                                        <p className="text-[#1a8a7d] font-medium mb-2">{t.bitRedirect}</p>
                                        <p className="text-xs text-gray-400">
                                            {language === 'he' ? 'Demo Mode - לחץ על הכפתור להמשך' : 'Demo Mode - Click button to continue'}
                                        </p>
                                    </motion.div>
                                )}

                                {paymentMethod === 'paypal' && (
                                    <motion.div
                                        key="paypal"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="text-center p-8 bg-blue-50 rounded-xl border border-blue-100"
                                    >
                                        <div className="w-24 h-24 mx-auto mb-4 bg-white rounded-xl flex items-center justify-center shadow-lg">
                                            <Wallet className="text-[#0070BA]" size={40} />
                                        </div>
                                        <p className="text-blue-800 font-medium mb-2">{t.paypalRedirect}</p>
                                        <p className="text-xs text-gray-400">
                                            {language === 'he' ? 'Demo Mode - לחץ על הכפתור להמשך' : 'Demo Mode - Click button to continue'}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Error Message */}
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-4 p-4 bg-red-50 text-red-600 rounded-xl text-center font-medium"
                                >
                                    {error}
                                </motion.div>
                            )}

                            {/* Payment Button */}
                            <Button
                                size="lg"
                                className="w-full mt-8 h-16 text-lg"
                                onClick={handlePayment}
                                disabled={isProcessing}
                            >
                                {isProcessing ? (
                                    <>
                                        <Loader2 className="ml-2 animate-spin" size={18} />
                                        {language === 'he' ? 'מעבד תשלום...' : 'Processing...'}
                                    </>
                                ) : (
                                    <>
                                        <Lock size={18} className="ml-2" />
                                        {t.securePay} ₪{total}
                                    </>
                                )}
                            </Button>

                            <div className="flex justify-center items-center gap-2 mt-4 text-xs text-gray-400">
                                <Lock size={12} />
                                <span>{t.sslSecure}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
}
